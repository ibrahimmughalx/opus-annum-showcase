import { migrate } from './migrations.js';
import { defaultStorage } from './storage.js';

export const FORMAT = 'local-first-planner-core';

/**
 * A small observable store that keeps one JSON document in a storage adapter.
 *
 *   const store = createStore({ key: 'my-planner', version: 2, defaults: { goals: [] } });
 *   store.update((data) => { data.goals.push({ title: 'Read 12 books' }); return data; });
 */
export function createStore({
  key,
  version = 1,
  defaults = {},
  migrations = {},
  storage = defaultStorage(),
} = {}) {
  if (!key) throw new Error('createStore: "key" is required');

  const listeners = new Set();
  let state = load();

  function fresh() {
    return { version, revision: 0, data: structuredClone(defaults) };
  }

  function load() {
    const raw = storage.getItem(key);
    if (!raw) return fresh();
    try {
      const saved = JSON.parse(raw);
      const data = migrate(saved.data, saved.version, version, migrations);
      return { version, revision: Number(saved.revision) || 0, data };
    } catch {
      // Unreadable or incompatible saved state: start clean instead of crashing.
      return fresh();
    }
  }

  function persist() {
    storage.setItem(key, JSON.stringify(state));
  }

  function notify() {
    for (const listener of listeners) listener(state.data, state.revision);
  }

  return {
    get: () => structuredClone(state.data),
    get revision() {
      return state.revision;
    },
    /** Replace the document with whatever `fn` returns (it receives a copy). */
    update(fn) {
      const next = fn(structuredClone(state.data));
      if (next === undefined) throw new Error('update: the callback must return the new data');
      state = { version, revision: state.revision + 1, data: next };
      persist();
      notify();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    reset() {
      state = fresh();
      storage.removeItem(key);
      notify();
    },
    /** A portable backup the user can keep: plain JSON text. */
    exportJSON() {
      return JSON.stringify(
        { format: FORMAT, version, revision: state.revision, exportedAt: new Date().toISOString(), data: state.data },
        null,
        2,
      );
    },
    /** Restore a backup. Throws on anything that is not a valid, compatible export. */
    importJSON(text) {
      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch {
        throw new Error('This file is not valid JSON.');
      }
      if (!parsed || parsed.format !== FORMAT) throw new Error('This file is not a backup from this app.');
      const data = migrate(parsed.data, parsed.version, version, migrations);
      state = { version, revision: Math.max(state.revision, Number(parsed.revision) || 0) + 1, data };
      persist();
      notify();
    },
  };
}

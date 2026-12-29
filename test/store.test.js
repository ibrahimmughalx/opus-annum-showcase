import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore, memoryStorage, FORMAT } from '../src/index.js';

const make = (extra = {}) =>
  createStore({ key: 'demo', version: 1, defaults: { goals: [] }, storage: memoryStorage(), ...extra });

test('starts from defaults', () => {
  const store = make();
  assert.deepEqual(store.get(), { goals: [] });
  assert.equal(store.revision, 0);
});

test('update persists, bumps the revision and notifies subscribers', () => {
  const storage = memoryStorage();
  const store = createStore({ key: 'demo', version: 1, defaults: { goals: [] }, storage });
  let calls = 0;
  store.subscribe(() => (calls += 1));
  store.update((d) => ({ goals: [...d.goals, 'Read 12 books'] }));
  assert.equal(store.revision, 1);
  assert.equal(calls, 1);
  const again = createStore({ key: 'demo', version: 1, defaults: { goals: [] }, storage });
  assert.deepEqual(again.get(), { goals: ['Read 12 books'] });
});

test('get returns a copy, so outside code cannot mutate the store', () => {
  const store = make();
  store.get().goals.push('sneaky');
  assert.deepEqual(store.get(), { goals: [] });
});

test('migrations upgrade old saved data step by step', () => {
  const storage = memoryStorage();
  storage.setItem('demo', JSON.stringify({ version: 1, revision: 4, data: { goals: ['a'] } }));
  const store = createStore({
    key: 'demo',
    version: 3,
    defaults: { goals: [], tags: [] },
    storage,
    migrations: {
      1: (d) => ({ ...d, goals: d.goals.map((title) => ({ title })) }),
      2: (d) => ({ ...d, tags: [] }),
    },
  });
  assert.deepEqual(store.get(), { goals: [{ title: 'a' }], tags: [] });
  assert.equal(store.revision, 4);
});

test('corrupt saved data falls back to defaults instead of crashing', () => {
  const storage = memoryStorage();
  storage.setItem('demo', '{not json');
  assert.deepEqual(createStore({ key: 'demo', defaults: { ok: true }, storage }).get(), { ok: true });
});

test('export then import round-trips', () => {
  const a = make();
  a.update(() => ({ goals: ['one', 'two'] }));
  const backup = a.exportJSON();
  assert.equal(JSON.parse(backup).format, FORMAT);
  const b = make();
  b.importJSON(backup);
  assert.deepEqual(b.get(), { goals: ['one', 'two'] });
});

test('import rejects junk, foreign files and newer versions', () => {
  const store = make();
  assert.throws(() => store.importJSON('nope'), /not valid JSON/);
  assert.throws(() => store.importJSON('{"format":"other"}'), /not a backup/);
  assert.throws(
    () => store.importJSON(JSON.stringify({ format: FORMAT, version: 9, data: {} })),
    /newer version/,
  );
});

test('reset clears saved data', () => {
  const store = make();
  store.update(() => ({ goals: ['x'] }));
  store.reset();
  assert.deepEqual(store.get(), { goals: [] });
});

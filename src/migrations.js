// Versioned state: every schema change gets one small migration step.
// migrations = { 1: (data) => data2, 2: (data) => data3, ... }
// The step stored under key N upgrades data from version N to N + 1.

export function migrate(data, from, to, migrations = {}) {
  if (!Number.isInteger(from) || !Number.isInteger(to)) {
    throw new TypeError('migrate: versions must be integers');
  }
  if (from > to) {
    throw new Error(`State is from a newer version (${from}) than this app understands (${to}).`);
  }
  let current = data;
  for (let v = from; v < to; v += 1) {
    const step = migrations[v];
    if (typeof step !== 'function') {
      throw new Error(`Missing migration from version ${v} to ${v + 1}.`);
    }
    current = step(current);
  }
  return current;
}

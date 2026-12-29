// Small, pure helpers for "how far along am I?" - works for goals that go up
// (save 5000) and goals that go down (lose 6 kg).

/** Fraction complete between 0 and 1. */
export function progress({ start = 0, target, current }) {
  if (![start, target, current].every(Number.isFinite)) return 0;
  const span = target - start;
  if (span === 0) return current === target ? 1 : 0;
  return Math.min(1, Math.max(0, (current - start) / span));
}

/** Evenly spaced checkpoints as fractions, e.g. stations(4) -> [0, 0.25, 0.5, 0.75, 1]. */
export function stations(count) {
  if (!Number.isInteger(count) || count < 1) throw new RangeError('stations: count must be a positive integer');
  return Array.from({ length: count + 1 }, (_, i) => i / count);
}

/** How many checkpoints (excluding the start) have been reached. */
export function reachedStations(fraction, count) {
  return stations(count)
    .slice(1)
    .filter((s) => fraction >= s - 1e-9).length;
}

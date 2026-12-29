import test from 'node:test';
import assert from 'node:assert/strict';
import { progress, stations, reachedStations } from '../src/index.js';

test('progress goes up toward a higher target', () => {
  assert.equal(progress({ start: 0, target: 100, current: 25 }), 0.25);
});

test('progress works for goals that go down', () => {
  assert.equal(progress({ start: 90, target: 80, current: 85 }), 0.5);
});

test('progress is clamped and safe with bad input', () => {
  assert.equal(progress({ start: 0, target: 10, current: 99 }), 1);
  assert.equal(progress({ start: 0, target: 10, current: -5 }), 0);
  assert.equal(progress({ start: 5, target: 5, current: 5 }), 1);
  assert.equal(progress({ target: NaN, current: 1 }), 0);
});

test('stations and reached stations', () => {
  assert.deepEqual(stations(4), [0, 0.25, 0.5, 0.75, 1]);
  assert.equal(reachedStations(0.5, 4), 2);
  assert.equal(reachedStations(0.49, 4), 1);
  assert.equal(reachedStations(1, 4), 4);
  assert.throws(() => stations(0), RangeError);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { monthGrid, daysInMonth } from '../src/index.js';

test('daysInMonth handles leap years', () => {
  assert.equal(daysInMonth(2028, 1), 29);
  assert.equal(daysInMonth(2027, 1), 28);
  assert.equal(daysInMonth(2027, 11), 31);
});

test('monthGrid rows always have 7 cells and cover the month', () => {
  const weeks = monthGrid(2027, 2); // March 2027, Monday start
  assert.ok(weeks.every((w) => w.length === 7));
  const inMonth = weeks.flat().filter((c) => c.inMonth);
  assert.equal(inMonth.length, 31);
  assert.equal(inMonth[0].date, '2027-03-01');
});

test('week start option shifts the first column', () => {
  assert.equal(monthGrid(2027, 2, 1)[0][0].date, '2027-03-01'); // 1 Mar 2027 is a Monday
  assert.equal(monthGrid(2027, 2, 0)[0][0].date, '2027-02-28'); // Sunday start pads one day back
});

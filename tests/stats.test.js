const test = require('node:test');
const assert = require('node:assert');
const { computeStats, daysInMonth, lastCountedDay } = require('../src/services/statsService');

test('daysInMonth handles leap years', () => {
  assert.strictEqual(daysInMonth(2020, 2), 29);
  assert.strictEqual(daysInMonth(2021, 2), 28);
  assert.strictEqual(daysInMonth(2021, 12), 31);
});

test('lastCountedDay: a past month counts every day, a future month none', () => {
  assert.strictEqual(lastCountedDay(2020, 1), 31);
  assert.strictEqual(lastCountedDay(2999, 1), 0);
});

test('computeStats: counts done days, percent and longest streak', () => {
  const days = ['2020-01-01', '2020-01-02', '2020-01-03', '2020-01-05'];
  const s = computeStats(2020, 1, days);
  assert.strictEqual(s.done, 4);
  assert.strictEqual(s.countedDays, 31);
  assert.strictEqual(s.percent, 13);
  assert.strictEqual(s.longestStreak, 3);
  assert.strictEqual(s.currentStreak, 0);
});

test('computeStats: a fully checked month is 100% with a full streak', () => {
  const days = Array.from({ length: 28 }, (_, i) => '2021-02-' + String(i + 1).padStart(2, '0'));
  const s = computeStats(2021, 2, days);
  assert.strictEqual(s.percent, 100);
  assert.strictEqual(s.longestStreak, 28);
  assert.strictEqual(s.currentStreak, 28);
});

test('computeStats: a future month has nothing to count', () => {
  const s = computeStats(2999, 1, []);
  assert.strictEqual(s.countedDays, 0);
  assert.strictEqual(s.percent, 0);
});
// Calendar maths with plain ISO dates ("2027-03-09"). It uses UTC arithmetic so
// daylight-saving changes can never shift a day.

const pad = (n) => String(n).padStart(2, '0');
export const toISO = (date) => `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;

export function daysInMonth(year, monthIndex) {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

/**
 * Weeks for one month, padded with days from the neighbouring months so every
 * row has 7 cells. weekStartsOn: 0 = Sunday, 1 = Monday.
 */
export function monthGrid(year, monthIndex, weekStartsOn = 1) {
  const first = new Date(Date.UTC(year, monthIndex, 1));
  const lead = (first.getUTCDay() - weekStartsOn + 7) % 7;
  const total = Math.ceil((lead + daysInMonth(year, monthIndex)) / 7) * 7;
  const start = Date.UTC(year, monthIndex, 1 - lead);
  const cells = Array.from({ length: total }, (_, i) => {
    const date = new Date(start + i * 86400000);
    return { date: toISO(date), inMonth: date.getUTCMonth() === monthIndex };
  });
  return Array.from({ length: total / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

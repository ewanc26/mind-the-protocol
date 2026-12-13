// The riso ink pair follows the season, as in the site design. Pure function, so it is testable.
export function currentSeason(date = new Date()) {
  const month = date.getMonth(); // 0 = January
  if (month === 11 || month <= 1) return 'winter';
  if (month <= 4) return 'spring';
  if (month <= 7) return 'summer';
  return 'autumn';
}

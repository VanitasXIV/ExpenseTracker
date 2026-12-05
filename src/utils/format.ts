const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function getMonthName(month: number): string {
  const name = Number.isInteger(month) ? MONTH_NAMES[month - 1] : undefined;

  if (name === undefined) {
    throw new RangeError(
      `Invalid month: ${month}. Must be an integer between 1 and 12.`,
    );
  }

  return name;
}

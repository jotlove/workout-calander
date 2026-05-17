const weekdayFmt = new Intl.DateTimeFormat(undefined, { weekday: 'long' });
const mediumFmt = new Intl.DateTimeFormat(undefined, {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

/** Parse YYYY-MM-DD as local calendar date */
export function parseLocalDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatDayTitle(isoDate: string): string {
  const dt = parseLocalDate(isoDate);
  return `${weekdayFmt.format(dt)} · ${mediumFmt.format(dt)}`;
}

export function todayIsoDate(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DATE_FORMAT = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

const MONTH_YEAR_FORMAT = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const MONTH_FORMAT = new Intl.DateTimeFormat('en', {
  month: 'short',
  timeZone: 'UTC',
});

function toDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value: string | null | undefined, fallback = '—'): string {
  const date = toDate(value);
  return date ? DATE_FORMAT.format(date) : fallback;
}

export function formatMonthYear(value: string | null | undefined, fallback = '—'): string {
  const date = toDate(value);
  return date ? MONTH_YEAR_FORMAT.format(date) : fallback;
}

export function getYear(value: string | null | undefined): number {
  const date = toDate(value);
  return date ? date.getUTCFullYear() : new Date().getFullYear();
}

export function formatMonth(value: string | null | undefined): string {
  const date = toDate(value);
  return date ? MONTH_FORMAT.format(date) : '';
}

export function formatClock(timestamp: number | null | undefined): string {
  if (!timestamp) return '';
  return new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit' }).format(new Date(timestamp));
}

export function padIndex(value: number): string {
  return String(value).padStart(2, '0');
}

/** Turn a topic or repo slug such as `local-first` into `Local first`. */
export function humanizeSlug(value: string): string {
  const cleaned = value.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return value;
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/** Turn an unknown repository name into a readable title. */
export function titleFromRepo(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1) : word))
    .join(' ');
}

export function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'project'
  );
}

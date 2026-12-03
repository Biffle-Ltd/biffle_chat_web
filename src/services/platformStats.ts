export type PlatformLanguage = {
  code: string;
  name: string;
};

export type PlatformStats = {
  asOf: string;
  creators: number;
  connections: number;
  payouts: number;
  users: number;
  /** Null when the snapshot predates this field or the value is unusable. */
  activeCreators: number | null;
  activeLanguageCount: number | null;
  activeLanguages: PlatformLanguage[];
};

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const STATS_TIMEOUT_MS = 8_000;

function isStatInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value);
}

function isCalendarDate(value: string): boolean {
  const match = ISO_DATE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function optionalCount(value: unknown): number | null {
  if (value === undefined || value === null) return null;
  return isStatInteger(value) && value >= 0 ? value : null;
}

function parseLanguages(value: unknown): PlatformLanguage[] {
  if (!Array.isArray(value)) return [];
  const languages: PlatformLanguage[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    if (item === null || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    if (typeof record.code !== "string" || typeof record.name !== "string") continue;
    const code = record.code.trim();
    const name = record.name.trim();
    if (!code || !name || code.length > 16 || name.length > 40) continue;
    const key = code.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    languages.push({ code, name });
  }
  return languages;
}

/** Accept a complete snapshot. The original four totals are required; the newer fields are not. */
export function parsePlatformStats(body: unknown): PlatformStats | null {
  if (body === null || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  if (typeof record.asOf !== "string" || !isCalendarDate(record.asOf)) return null;

  const { creators, connections, payouts, users } = record;
  if (
    !isStatInteger(creators) ||
    !isStatInteger(connections) ||
    !isStatInteger(payouts) ||
    !isStatInteger(users)
  ) {
    return null;
  }

  return {
    asOf: record.asOf,
    creators,
    connections,
    payouts,
    users,
    activeCreators: optionalCount(record.activeCreators),
    activeLanguageCount: optionalCount(record.activeLanguageCount),
    activeLanguages: parseLanguages(record.activeLanguages),
  };
}

/** "Spoken in Hindi · English" — empty when there is nothing to say. */
export function formatLanguageLine(
  languages: PlatformLanguage[],
  count: number | null
): string {
  const names = languages.map((language) => language.name);
  const total = count !== null && count > names.length ? count : names.length;
  if (total <= 0) return "";
  if (names.length === 0) {
    return `Spoken in ${total} ${total === 1 ? "language" : "languages"}`;
  }
  const shown = names.slice(0, 8);
  const hidden = total - shown.length;
  const list = shown.join(" · ");
  if (hidden > 0) return `Spoken in ${list} and ${hidden} more`;
  return names.length === 1 ? `Spoken in ${names[0]}` : `Spoken in ${list}`;
}

/** "2026-12-02" → "As of 2 Dec 2026". The timezone field is never rendered. */
export function formatAsOfCaption(asOf: string): string {
  const match = ISO_DATE.exec(asOf);
  if (!match || !isCalendarDate(asOf)) return "";
  const day = Number(match[3]);
  const month = MONTHS[Number(match[2]) - 1];
  return `As of ${day} ${month} ${match[1]}`;
}

/** Indian digit grouping: 550851 → 5,50,851. Unsafe numbers never print as 1e+21. */
export function formatIndianCount(value: number): string {
  if (!Number.isSafeInteger(value)) return "";
  const sign = value < 0 ? "-" : "";
  const digits = Math.abs(value).toString();
  if (digits.length <= 3) return `${sign}${digits}`;
  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3);
  const grouped = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${sign}${grouped},${lastThree}`;
}

/** Whole rupees, not paise: 3380400 → ₹33,80,400. */
export function formatIndianRupees(value: number): string {
  if (!Number.isSafeInteger(value)) return "";
  const sign = value < 0 ? "-" : "";
  return `${sign}₹${formatIndianCount(Math.abs(value))}`;
}

function trimTenths(value: number): string {
  return value.toFixed(1).replace(/\.0$/, "");
}

/** 1872 → 1.8k, 550851 → 550k. Floors, so the plus suffix never overstates. */
function compactCount(abs: number, kilo: "k" | "K" = "k"): string {
  if (abs < 1000) return String(abs);
  if (abs < 10_000) return `${trimTenths(Math.floor(abs / 100) / 10)}${kilo}`;
  if (abs < 1_000_000) return `${Math.floor(abs / 1000)}${kilo}`;
  if (abs < 10_000_000) return `${trimTenths(Math.floor(abs / 100_000) / 10)}M`;
  return `${Math.floor(abs / 1_000_000)}M`;
}

/** 3380400 → 33.8L. Lakhs and crores, because the figure is rupees. */
function compactRupees(abs: number): string {
  if (abs < 100_000) return compactCount(abs);
  if (abs < 10_000_000) return `${trimTenths(Math.floor(abs / 10_000) / 10)}L`;
  if (abs < 100_000_000) return `${trimTenths(Math.floor(abs / 1_000_000) / 10)}Cr`;
  return `${Math.floor(abs / 10_000_000)}Cr`;
}

export function formatCompactPlus(value: number, kilo: "k" | "K" = "k"): string {
  if (!Number.isSafeInteger(value)) return "";
  if (value === 0) return "0";
  const sign = value < 0 ? "-" : "";
  return `${sign}${compactCount(Math.abs(value), kilo)}+`;
}

export function formatCompactRupees(value: number): string {
  if (!Number.isSafeInteger(value)) return "";
  if (value === 0) return "₹0";
  const sign = value < 0 ? "-" : "";
  return `${sign}₹${compactRupees(Math.abs(value))}+`;
}

/**
 * One public GET. Returns null when the snapshot cannot be shown.
 * The response body is never surfaced to the page.
 */
export async function fetchPlatformStats(
  apiBase: string,
  signal?: AbortSignal
): Promise<PlatformStats | null> {
  const base = apiBase.replace(/\/+$/, "");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), STATS_TIMEOUT_MS);
  const abort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener("abort", abort, { once: true });
  }

  try {
    const response = await fetch(`${base}/api/v1/biffle/stats/`, {
      method: "GET",
      credentials: "omit",
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    return parsePlatformStats(body);
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", abort);
  }
}

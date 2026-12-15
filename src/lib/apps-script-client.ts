export interface CalendarDayInfo {
  date: string;
  weekday: number;
  enabled: boolean;
  availableCount: number;
}

export interface CalendarOverviewResponse {
  ok: boolean;
  timezone: string;
  todayIst: string;
  horizonDays: number;
  dates: CalendarDayInfo[];
  error?: string;
}

export interface SlotAvailabilityItem {
  time: string;
  displayTime: string;
  slotKey: string;
  available: boolean;
}

export interface DateAvailabilityResponse {
  ok: boolean;
  date: string;
  displayDate?: string;
  timezone: string;
  enabled: boolean;
  slots: SlotAvailabilityItem[];
  error?: string;
}

export interface BookingApiResponse {
  ok: boolean;
  status: "BOOKED" | "SUBMITTED" | "SLOT_TAKEN" | "RETRY" | "VALIDATION_ERROR" | "INVALID_SLOT" | "INVALID_REQUEST";
  request_id?: string;
  slot?: string | null;
  displayDate?: string | null;
  displayTime?: string | null;
  duplicate?: boolean;
  error?: string;
}

function getAppsScriptUrl(): string {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  if (!url) {
    throw new Error("Missing GOOGLE_APPS_SCRIPT_URL server environment variable.");
  }
  return url;
}

export async function fetchFromAppsScript<T>(searchParams: Record<string, string>): Promise<T> {
  const baseUrl = getAppsScriptUrl();
  const url = new URL(baseUrl);
  Object.entries(searchParams).forEach(([key, val]) => {
    if (val) url.searchParams.set(key, val);
  });

  const res = await fetch(url.toString(), {
    method: "GET",
    cache: "no-store",
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`Apps Script GET failed with HTTP ${res.status}`);
  }

  return (await res.json()) as T;
}

export async function postToAppsScript(payload: Record<string, unknown>): Promise<BookingApiResponse> {
  const baseUrl = getAppsScriptUrl();

  const res = await fetch(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
    cache: "no-store",
    redirect: "follow",
    signal: AbortSignal.timeout(20000),
  });

  if (!res.ok) {
    throw new Error(`Apps Script POST failed with HTTP ${res.status}`);
  }

  return (await res.json()) as BookingApiResponse;
}

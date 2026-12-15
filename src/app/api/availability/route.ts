import { NextRequest, NextResponse } from "next/server";
import {
  CalendarOverviewResponse,
  DateAvailabilityResponse,
  fetchFromAppsScript,
} from "@/lib/apps-script-client";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const mode = req.nextUrl.searchParams.get("mode");
    const date = req.nextUrl.searchParams.get("date");

    if (mode === "calendar") {
      const data = await fetchFromAppsScript<CalendarOverviewResponse>({ action: "calendar" });
      return NextResponse.json(data, {
        status: data.ok ? 200 : 502,
        headers: { "Cache-Control": "no-store" },
      });
    }

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        { ok: false, error: "Valid YYYY-MM-DD date query parameter is required." },
        { status: 400 }
      );
    }

    const data = await fetchFromAppsScript<DateAvailabilityResponse>({
      action: "availability",
      date,
    });

    return NextResponse.json(data, {
      status: data.ok ? 200 : 502,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to load live availability right now. Please try again.",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 503 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { postToAppsScript } from "@/lib/apps-script-client";
import {
  BRANCH_META,
  isValidChannelUrl,
  ServiceType,
  validateEmail,
} from "@/data/qualification-quiz.data";

export const dynamic = "force-dynamic";

function validateRequestPayload(body: Record<string, unknown>): string | null {
  const requestId = typeof body.request_id === "string" ? body.request_id.trim() : "";
  if (requestId.length < 8) return "Missing valid request identifier.";

  const serviceType = body.service_type as ServiceType;
  if (!serviceType || !(serviceType in BRANCH_META)) {
    return "Invalid service selection.";
  }

  const fullName = typeof body.full_name === "string" ? body.full_name.trim() : "";
  if (fullName.length < 2) return "Full Name is required.";

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!validateEmail(email)) return "Please enter a valid email address.";

  const whatsapp = typeof body.whatsapp_e164 === "string" ? body.whatsapp_e164.trim() : "";
  if (!/^\+[1-9]\d{6,14}$/.test(whatsapp)) {
    return "Please enter a valid WhatsApp mobile number.";
  }

  const branchQuestions = BRANCH_META[serviceType].questions;
  for (const q of branchQuestions) {
    if (["full_name", "email", "whatsapp"].includes(q.field)) continue;

    const val = body[q.field];

    if (q.field === "channel_url") {
      if (!isValidChannelUrl(typeof val === "string" ? val : "", q.required)) {
        return q.required
          ? "Please enter a valid YouTube channel link."
          : "Please enter a valid YouTube URL or leave it blank.";
      }
      continue;
    }

    if (q.kind === "single" && q.options) {
      const allowedLabels = q.options.map((o) => o.label);
      if (typeof val !== "string" || !allowedLabels.includes(val)) {
        return `Please select a valid answer for question ${q.id}.`;
      }
    }

    if (q.kind === "multi" && q.options) {
      const allowedLabels = q.options.map((o) => o.label);
      if (!Array.isArray(val) || val.length === 0 || !val.every((v) => typeof v === "string" && allowedLabels.includes(v))) {
        return `Please select at least one option for question ${q.id}.`;
      }
    }
  }

  if (BRANCH_META[serviceType].hasBooking) {
    const bookingDate = typeof body.booking_date === "string" ? body.booking_date.trim() : "";
    const bookingTime = typeof body.booking_time === "string" ? body.booking_time.trim() : "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate) || !/^\d{2}:\d{2}$/.test(bookingTime)) {
      return "Please select a valid strategy call date and time.";
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const validationError = validateRequestPayload(body);

    if (validationError) {
      return NextResponse.json(
        { ok: false, status: "VALIDATION_ERROR", error: validationError },
        { status: 400 }
      );
    }

    const result = await postToAppsScript(body);

    if (!result.ok) {
      const statusCode =
        result.status === "SLOT_TAKEN"
          ? 409
          : result.status === "VALIDATION_ERROR" || result.status === "INVALID_SLOT" || result.status === "INVALID_REQUEST"
            ? 400
            : 503;
      return NextResponse.json(result, { status: statusCode });
    }

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        status: "RETRY",
        error: "Network error while saving your request. Please retry.",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 503 }
    );
  }
}

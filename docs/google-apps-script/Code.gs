/**
 * YouTooGrow — Google Sheets Lead Capture & Custom Strategy Call Scheduler
 * Compatible with Business Growth (11Q + Booking), Creator Growth (11Q + Booking),
 * and Channel Audit Only (8Q, No Booking).
 */

const SHEET_LEADS = "Leads";
const SHEET_SETTINGS = "Settings";
const LOCK_WAIT_MS = 10000;

const COL = {
  REQUEST_ID: "Request ID",
  SUBMITTED_AT: "Submitted At",
  SERVICE_TYPE: "Service Type",
  FULL_NAME: "Full Name",
  EMAIL: "Email Address",
  WHATSAPP: "WhatsApp Number",
  BUSINESS_TYPE: "Business Type",
  BUSINESS_OFFER: "Business Offer",
  MONTHLY_REVENUE: "Monthly Revenue",
  BUSINESS_YT_STATUS: "Business YT Status",
  BUSINESS_GOALS: "Business Goals",
  CREATOR_STATUS: "Creator Status",
  CREATOR_SUBSCRIBERS: "Creator Subscribers",
  CREATOR_CONTENT_TYPE: "Creator Content Type",
  CREATOR_GOALS: "Creator Goals",
  CREATOR_CHALLENGES: "Creator Challenges",
  START_TIMELINE: "Start Timeline",
  INVESTMENT_READINESS: "Investment Readiness",
  AUDIT_SUBSCRIBERS: "Audit Subscribers",
  AUDIT_CONTENT_TYPE: "Audit Content Type",
  AUDIT_PROBLEMS: "Audit Problems",
  AUDIT_FOCUS: "Audit Focus",
  CHANNEL_URL: "Channel URL",
  BOOKING_DATE: "Booking Date",
  BOOKING_TIME: "Booking Time",
  TIMEZONE: "Timezone",
  SLOT_KEY: "Slot Key",
  BOOKING_STATUS: "Booking Status",
  LEAD_STATUS: "Lead Status",
  CALL_STATUS: "Call Status",
  SALES_STATUS: "Sales Status",
  FOLLOW_UP_DATE: "Follow-Up Date",
  NOTES: "Notes",
};

const LEADS_HEADERS = [
  COL.REQUEST_ID,
  COL.SUBMITTED_AT,
  COL.SERVICE_TYPE,
  COL.FULL_NAME,
  COL.EMAIL,
  COL.WHATSAPP,
  COL.BUSINESS_TYPE,
  COL.BUSINESS_OFFER,
  COL.MONTHLY_REVENUE,
  COL.BUSINESS_YT_STATUS,
  COL.BUSINESS_GOALS,
  COL.CREATOR_STATUS,
  COL.CREATOR_SUBSCRIBERS,
  COL.CREATOR_CONTENT_TYPE,
  COL.CREATOR_GOALS,
  COL.CREATOR_CHALLENGES,
  COL.START_TIMELINE,
  COL.INVESTMENT_READINESS,
  COL.AUDIT_SUBSCRIBERS,
  COL.AUDIT_CONTENT_TYPE,
  COL.AUDIT_PROBLEMS,
  COL.AUDIT_FOCUS,
  COL.CHANNEL_URL,
  COL.BOOKING_DATE,
  COL.BOOKING_TIME,
  COL.TIMEZONE,
  COL.SLOT_KEY,
  COL.BOOKING_STATUS,
  COL.LEAD_STATUS,
  COL.CALL_STATUS,
  COL.SALES_STATUS,
  COL.FOLLOW_UP_DATE,
  COL.NOTES,
];

const LEADS_COLUMN_WIDTHS = [
  155, // Request ID
  165, // Submitted At
  150, // Service Type
  170, // Full Name
  220, // Email Address
  165, // WhatsApp Number
  185, // Business Type
  195, // Business Offer
  195, // Monthly Revenue
  205, // Business YT Status
  245, // Business Goals
  210, // Creator Status
  180, // Creator Subscribers
  195, // Creator Content Type
  245, // Creator Goals
  255, // Creator Challenges
  180, // Start Timeline
  230, // Investment Readiness
  175, // Audit Subscribers
  185, // Audit Content Type
  255, // Audit Problems
  245, // Audit Focus
  255, // Channel URL
  140, // Booking Date
  130, // Booking Time
  135, // Timezone
  165, // Slot Key
  140, // Booking Status
  125, // Lead Status
  130, // Call Status
  130, // Sales Status
  140, // Follow-Up Date
  260, // Notes
];

const DEFAULT_SETTINGS = [
  ["timezone", "Asia/Kolkata", "IANA timezone (do not remove)"],
  ["working_days", "1,2,3,4,5,6", "1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat, 7=Sun"],
  ["windows", "10:00-13:00,14:00-18:00", "24h IST intervals, comma-separated"],
  ["slot_duration_min", "30", "Call duration in minutes"],
  ["booking_horizon_days", "14", "Number of future days open for booking"],
  ["blocked_dates", "", "Holidays YYYY-MM-DD, comma-separated"],
  ["blocked_slots", "", "Specific YYYY-MM-DD|HH:mm slots to block, comma-separated"],
  ["min_notice_min", "0", "Minimum lead notice in minutes from current IST time"],
];

const ALLOWED_OPTIONS = {
  service_type: ["business_growth", "creator_growth", "channel_audit"],
  business_type: ["Online Business", "Local / Offline Business", "Both Online & Offline"],
  business_offer: ["Physical Products", "Digital Products", "Services", "Both Products & Services"],
  monthly_revenue: [
    "Just starting / No revenue yet",
    "Below ₹1 Lakh",
    "₹1 Lakh – ₹3 Lakhs",
    "₹3 Lakhs – ₹5 Lakhs",
    "₹5 Lakhs – ₹10 Lakhs",
    "₹10 Lakhs – ₹25 Lakhs",
    "₹25 Lakhs – ₹50 Lakhs",
    "₹50 Lakhs+",
  ],
  business_yt_status: [
    "Yes, actively uploading videos",
    "Yes, but not uploading regularly",
    "No, starting from scratch",
  ],
  business_goals: [
    "Increase brand awareness & reach",
    "Generate more leads and inquiries",
    "Increase product or service sales",
    "Build brand trust and authority",
    "Grow my offline business online",
  ],
  creator_status: [
    "Planning to start a new channel",
    "Already uploading videos regularly",
    "Uploading videos occasionally",
    "Inactive channel, looking to restart",
  ],
  creator_subscribers: [
    "No channel yet",
    "Below 1,000",
    "1,000 – 10,000",
    "10,000 – 50,000",
    "50,000 – 100,000",
    "100,000 – 500,000",
    "500,000+",
  ],
  creator_content_type: [
    "Long-form videos",
    "YouTube Shorts",
    "Both Long-form & Shorts",
    "Not sure yet, I need guidance",
  ],
  creator_goals: [
    "Increase views and subscribers",
    "Build my personal brand",
    "Get my channel monetized",
    "Increase YouTube revenue",
    "Get more brand deals and sponsorships",
    "Become a full-time content creator",
  ],
  creator_challenges: [
    "Finding the right video topics",
    "Getting enough views",
    "Low click-through rate (CTR)",
    "Low audience retention",
    "Video editing and production",
    "Lack of consistency",
    "Lack of a proper growth strategy",
    "I don't know where to start",
  ],
  start_timeline: [
    "As soon as possible",
    "Within the next 15 days",
    "Within the next 30 days",
    "Just exploring my options",
  ],
  investment_readiness_business: [
    "Yes, I'm ready to invest in my business growth",
    "Yes, depending on the strategy and pricing",
    "No, I'm not ready to invest right now",
  ],
  investment_readiness_creator: [
    "Yes, I'm ready to invest",
    "Yes, depending on the strategy and pricing",
    "No, I'm not ready to invest right now",
  ],
  audit_subscribers: [
    "Below 1,000",
    "1,000 – 10,000",
    "10,000 – 50,000",
    "50,000 – 100,000",
    "100,000 – 500,000",
    "500,000+",
  ],
  audit_content_type: [
    "Long-form Videos",
    "YouTube Shorts",
    "Both Long-form & Shorts",
  ],
  audit_problems: [
    "Low views and impressions",
    "Low click-through rate (CTR)",
    "Low audience retention",
    "Slow subscriber growth",
    "Difficulty finding video topics",
    "Channel growth has stopped",
    "I'm not sure what's wrong with my channel",
  ],
  audit_focus: [
    "Content strategy & topic selection",
    "Titles & thumbnails",
    "Scripting & audience retention",
    "Video editing & quality",
    "Channel branding",
    "Complete channel analysis",
  ],
};

/**
 * Run this once manually in the Apps Script Editor after pasting to create & format tabs cleanly.
 */
function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureSheetsExist(ss, true);
  return "Leads and Settings tabs formatted cleanly.";
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("YouTooGrow")
    .addItem("Initialize / Format Tabs", "setupSheets")
    .addToUi();
}

function ensureSheetsExist(ss, formatHeaders) {
  let leads = ss.getSheetByName(SHEET_LEADS);
  if (!leads) {
    leads = ss.insertSheet(SHEET_LEADS);
  }
  const leadsRowCount = leads.getLastRow();
  if (leadsRowCount === 0 || (formatHeaders && leadsRowCount === 1)) {
    const headerRange = leads.getRange(1, 1, 1, LEADS_HEADERS.length);
    headerRange.setValues([LEADS_HEADERS]);
    styleHeaderRange(leads, headerRange, LEADS_COLUMN_WIDTHS);
  }

  let settings = ss.getSheetByName(SHEET_SETTINGS);
  if (!settings) {
    settings = ss.insertSheet(SHEET_SETTINGS);
  }
  const settingsRowCount = settings.getLastRow();
  if (settingsRowCount === 0 || (formatHeaders && settingsRowCount <= 1)) {
    const sHeaders = ["Setting Key", "Value", "Description"];
    const sHeaderRange = settings.getRange(1, 1, 1, 3);
    sHeaderRange.setValues([sHeaders]);
    styleHeaderRange(settings, sHeaderRange, [200, 220, 420]);
    if (settings.getLastRow() <= 1) {
      DEFAULT_SETTINGS.forEach(function (row) {
        settings.appendRow([row[0], "'" + row[1], row[2]]);
      });
    }
  } else if (formatHeaders) {
    const sHeaderRange = settings.getRange(1, 1, 1, 3);
    sHeaderRange.setValues([["Setting Key", "Value", "Description"]]);
    styleHeaderRange(settings, sHeaderRange, [200, 220, 420]);
  }

  return { leads: leads, settings: settings };
}

function styleHeaderRange(sheet, headerRange, widths) {
  headerRange
    .setFontWeight("bold")
    .setFontSize(10)
    .setBackground("#f3f4f6")
    .setFontColor("#111827")
    .setVerticalAlignment("middle")
    .setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP)
    .setBorder(false, false, true, false, false, false, "#dc2626", SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
  sheet.setRowHeight(1, 38);
  sheet.setFrozenRows(1);
  if (Array.isArray(widths)) {
    for (let c = 0; c < widths.length; c++) {
      sheet.setColumnWidth(c + 1, widths[c]);
    }
  }
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = String(params.action || "health").trim();
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheets = ensureSheetsExist(ss, false);

    if (action === "health") {
      return jsonResponse({
        ok: true,
        status: "READY",
        service: "YouTooGrow Sheets Booking Backend",
        timezone: readSettings(sheets.settings).timezone,
        leadsCount: Math.max(0, sheets.leads.getLastRow() - 1),
      });
    }

    if (action === "calendar") {
      return jsonResponse(getCalendarOverview(sheets.settings, sheets.leads));
    }

    if (action === "availability") {
      const dateStr = String(params.date || "").trim();
      return jsonResponse(getDateAvailability(dateStr, sheets.settings, sheets.leads));
    }

    return jsonResponse({ ok: false, error: "UNKNOWN_ACTION" });
  } catch (err) {
    return jsonResponse({ ok: false, error: "SERVER_ERROR", message: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, status: "INVALID_REQUEST", error: "Missing request body" });
    }

    const payload = JSON.parse(e.postData.contents);
    const result = handleSubmission(payload);
    return jsonResponse(result);
  } catch (err) {
    return jsonResponse({
      ok: false,
      status: "RETRY",
      error: String(err && err.message ? err.message : err),
    });
  }
}

function handleSubmission(payload) {
  const validationError = validatePayload(payload);
  if (validationError) {
    return { ok: false, status: "VALIDATION_ERROR", error: validationError };
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(LOCK_WAIT_MS)) {
    return { ok: false, status: "RETRY", error: "Server busy, please try again." };
  }

  try {
    const sheets = ensureSheetsExist(ss, false);
    const settings = readSettings(sheets.settings);
    const leads = sheets.leads;

    const existing = findRowByRequestId(leads, payload.request_id);
    if (existing) {
      if (isMatchingPayload(existing, payload)) {
        return {
          ok: true,
          status: payload.service_type === "channel_audit" ? "SUBMITTED" : "BOOKED",
          request_id: payload.request_id,
          slot: existing[COL.SLOT_KEY] || null,
          duplicate: true,
        };
      }
      return { ok: false, status: "INVALID_REQUEST", error: "request_id already exists with different data." };
    }

    let slotInfo = null;
    let bookingStatus = "";

    if (payload.service_type !== "channel_audit") {
      slotInfo = normalizeISTSlot(payload.booking_date, payload.booking_time, settings);
      if (!slotInfo.valid) {
        return { ok: false, status: "INVALID_SLOT", error: slotInfo.reason };
      }

      const occupied = getOccupiedSlotsSet(leads, settings);
      if (occupied[slotInfo.key]) {
        return {
          ok: false,
          status: "SLOT_TAKEN",
          error: "This time slot is no longer available. Please select another slot.",
        };
      }
      bookingStatus = "BOOKED";
    }

    const submittedAt = Utilities.formatDate(new Date(), settings.timezone, "yyyy-MM-dd HH:mm:ss");
    const row = buildLeadRow(payload, slotInfo, bookingStatus, settings.timezone, submittedAt);

    leads.appendRow(row);
    SpreadsheetApp.flush();

    return {
      ok: true,
      status: payload.service_type === "channel_audit" ? "SUBMITTED" : "BOOKED",
      request_id: payload.request_id,
      slot: slotInfo ? slotInfo.key : null,
      displayDate: slotInfo ? slotInfo.displayDate : null,
      displayTime: slotInfo ? slotInfo.displayTime : null,
    };
  } finally {
    lock.releaseLock();
  }
}

function readSettings(settingsSheet) {
  const rows = settingsSheet.getDataRange().getDisplayValues();
  const map = {};
  for (let i = 1; i < rows.length; i++) {
    const key = String(rows[i][0] || "").trim();
    const val = String(rows[i][1] || "").trim();
    if (key) map[key] = val;
  }

  const timezone = map.timezone || "Asia/Kolkata";
  const workingDaysRaw = map.working_days || "1,2,3,4,5,6";
  const workingDays = workingDaysRaw
    .split(",")
    .map(function (s) {
      return parseInt(s.trim(), 10);
    })
    .filter(function (n) {
      return n >= 1 && n <= 7;
    });

  const windowsRaw = map.windows || "10:00-13:00,14:00-18:00";
  const windows = windowsRaw
    .split(",")
    .map(function (w) {
      const parts = w.trim().split("-");
      if (parts.length !== 2) return null;
      return { startMin: hhmmToMinutes(parts[0]), endMin: hhmmToMinutes(parts[1]) };
    })
    .filter(function (w) {
      return w && w.startMin !== null && w.endMin !== null && w.endMin > w.startMin;
    });

  const slotDurationMin = Math.max(10, parseInt(map.slot_duration_min || "30", 10) || 30);
  const horizonDays = Math.max(1, Math.min(60, parseInt(map.booking_horizon_days || "14", 10) || 14));
  const minNoticeMin = Math.max(0, parseInt(map.min_notice_min || "0", 10) || 0);

  const blockedDates = {};
  String(map.blocked_dates || "")
    .split(",")
    .forEach(function (d) {
      const clean = d.trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) blockedDates[clean] = true;
    });

  const blockedSlots = {};
  String(map.blocked_slots || "")
    .split(",")
    .forEach(function (s) {
      const clean = s.trim();
      if (/^\d{4}-\d{2}-\d{2}\|\d{2}:\d{2}$/.test(clean)) blockedSlots[clean] = true;
    });

  return {
    timezone: timezone,
    workingDays: workingDays.length ? workingDays : [1, 2, 3, 4, 5, 6],
    windows: windows.length ? windows : [{ startMin: 600, endMin: 780 }, { startMin: 840, endMin: 1080 }],
    slotDurationMin: slotDurationMin,
    horizonDays: horizonDays,
    minNoticeMin: minNoticeMin,
    blockedDates: blockedDates,
    blockedSlots: blockedSlots,
  };
}

function getCalendarOverview(settingsSheet, leadsSheet) {
  const settings = readSettings(settingsSheet);
  const occupied = getOccupiedSlotsSet(leadsSheet, settings);
  const nowInfo = getCurrentISTInfo(settings.timezone);

  const dates = [];
  for (let offset = 0; offset < settings.horizonDays; offset++) {
    const dateStr = addDaysToYmd(nowInfo.dateStr, offset);
    const isoDay = getIsoWeekday(dateStr); // 1=Mon..7=Sun
    const isWorking = settings.workingDays.indexOf(isoDay) !== -1 && !settings.blockedDates[dateStr];
    const daySlots = isWorking ? generateSlotsForDate(dateStr, settings, occupied, nowInfo) : [];
    const availableCount = daySlots.filter(function (s) {
      return s.available;
    }).length;

    dates.push({
      date: dateStr,
      weekday: isoDay,
      enabled: isWorking && availableCount > 0,
      availableCount: availableCount,
    });
  }

  return {
    ok: true,
    timezone: settings.timezone,
    todayIst: nowInfo.dateStr,
    horizonDays: settings.horizonDays,
    dates: dates,
  };
}

function getDateAvailability(dateStr, settingsSheet, leadsSheet) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return { ok: false, error: "INVALID_DATE", slots: [] };
  }

  const settings = readSettings(settingsSheet);
  const nowInfo = getCurrentISTInfo(settings.timezone);
  const diffDays = daysBetweenYmd(nowInfo.dateStr, dateStr);
  const isoDay = getIsoWeekday(dateStr);

  if (
    diffDays < 0 ||
    diffDays >= settings.horizonDays ||
    settings.workingDays.indexOf(isoDay) === -1 ||
    settings.blockedDates[dateStr]
  ) {
    return { ok: true, date: dateStr, timezone: settings.timezone, enabled: false, slots: [] };
  }

  const occupied = getOccupiedSlotsSet(leadsSheet, settings);
  const slots = generateSlotsForDate(dateStr, settings, occupied, nowInfo);

  return {
    ok: true,
    date: dateStr,
    displayDate: formatDisplayDate(dateStr),
    timezone: settings.timezone,
    enabled: true,
    slots: slots,
  };
}

function generateSlotsForDate(dateStr, settings, occupied, nowInfo) {
  const slots = [];
  settings.windows.forEach(function (w) {
    for (let m = w.startMin; m + settings.slotDurationMin <= w.endMin; m += settings.slotDurationMin) {
      const hhmm = minutesToHhmm(m);
      const slotKey = dateStr + "|" + hhmm;
      const isPastToday = dateStr === nowInfo.dateStr && m <= nowInfo.minutesOfDay + settings.minNoticeMin;
      if (isPastToday) continue;

      slots.push({
        time: hhmm,
        displayTime: format12Hour(hhmm),
        slotKey: slotKey,
        available: !occupied[slotKey],
      });
    }
  });
  return slots;
}

function getOccupiedSlotsSet(leadsSheet, settings) {
  const occupied = {};
  Object.keys(settings.blockedSlots).forEach(function (k) {
    occupied[k] = true;
  });

  const rows = leadsSheet.getDataRange().getDisplayValues();
  if (rows.length <= 1) return occupied;

  const headers = rows[0];
  const idxSlotKey = headers.indexOf(COL.SLOT_KEY);
  const idxStatus = headers.indexOf(COL.BOOKING_STATUS);
  if (idxSlotKey === -1 || idxStatus === -1) return occupied;

  for (let i = 1; i < rows.length; i++) {
    const slotKey = String(rows[i][idxSlotKey] || "").trim();
    const status = String(rows[i][idxStatus] || "").trim().toUpperCase();
    if (slotKey && status === "BOOKED") {
      occupied[slotKey] = true;
    }
  }
  return occupied;
}

function normalizeISTSlot(dateStr, timeStr, settings) {
  const cleanDate = String(dateStr || "").trim();
  const cleanTime = String(timeStr || "").trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(cleanDate) || !/^\d{2}:\d{2}$/.test(cleanTime)) {
    return { valid: false, reason: "Invalid date or time format." };
  }

  const nowInfo = getCurrentISTInfo(settings.timezone);
  const diffDays = daysBetweenYmd(nowInfo.dateStr, cleanDate);
  if (diffDays < 0 || diffDays >= settings.horizonDays) {
    return { valid: false, reason: "Selected date is outside the booking window." };
  }

  const isoDay = getIsoWeekday(cleanDate);
  if (settings.workingDays.indexOf(isoDay) === -1 || settings.blockedDates[cleanDate]) {
    return { valid: false, reason: "Selected date is unavailable." };
  }

  const targetMin = hhmmToMinutes(cleanTime);
  if (targetMin === null) return { valid: false, reason: "Invalid time." };

  if (cleanDate === nowInfo.dateStr && targetMin <= nowInfo.minutesOfDay + settings.minNoticeMin) {
    return { valid: false, reason: "Selected time slot has already passed." };
  }

  let matchesConfiguredSlot = false;
  settings.windows.forEach(function (w) {
    for (let m = w.startMin; m + settings.slotDurationMin <= w.endMin; m += settings.slotDurationMin) {
      if (m === targetMin) matchesConfiguredSlot = true;
    }
  });

  if (!matchesConfiguredSlot) {
    return { valid: false, reason: "Selected time is not a valid booking slot." };
  }

  return {
    valid: true,
    date: cleanDate,
    time: cleanTime,
    key: cleanDate + "|" + cleanTime,
    displayDate: formatDisplayDate(cleanDate),
    displayTime: format12Hour(cleanTime),
  };
}

function validatePayload(p) {
  if (!p || typeof p !== "object") return "Invalid payload.";
  if (!p.request_id || String(p.request_id).trim().length < 8) return "Missing valid request_id.";

  const st = String(p.service_type || "").trim();
  if (ALLOWED_OPTIONS.service_type.indexOf(st) === -1) return "Invalid service_type.";

  if (!p.full_name || String(p.full_name).trim().length < 2) return "Full Name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(p.email || "").trim())) return "Valid Email Address is required.";
  if (!/^\+[1-9]\d{6,14}$/.test(String(p.whatsapp_e164 || "").trim())) return "Valid international WhatsApp number is required.";

  if (st === "business_growth") {
    if (ALLOWED_OPTIONS.business_type.indexOf(p.business_type) === -1) return "Invalid business_type.";
    if (ALLOWED_OPTIONS.business_offer.indexOf(p.business_offer) === -1) return "Invalid business_offer.";
    if (ALLOWED_OPTIONS.monthly_revenue.indexOf(p.monthly_revenue) === -1) return "Invalid monthly_revenue.";
    if (ALLOWED_OPTIONS.business_yt_status.indexOf(p.business_yt_status) === -1) return "Invalid business_yt_status.";
    if (!isValidMulti(p.business_goals, ALLOWED_OPTIONS.business_goals)) return "Select at least one business goal.";
    if (ALLOWED_OPTIONS.start_timeline.indexOf(p.start_timeline) === -1) return "Invalid start_timeline.";
    if (ALLOWED_OPTIONS.investment_readiness_business.indexOf(p.investment_readiness) === -1) return "Invalid investment_readiness.";
    if (p.channel_url && !isValidUrl(p.channel_url)) return "Invalid optional YouTube URL.";
    if (!p.booking_date || !p.booking_time) return "Booking date and time are required.";
  }

  if (st === "creator_growth") {
    if (ALLOWED_OPTIONS.creator_status.indexOf(p.creator_status) === -1) return "Invalid creator_status.";
    if (ALLOWED_OPTIONS.creator_subscribers.indexOf(p.creator_subscribers) === -1) return "Invalid creator_subscribers.";
    if (ALLOWED_OPTIONS.creator_content_type.indexOf(p.creator_content_type) === -1) return "Invalid creator_content_type.";
    if (!isValidMulti(p.creator_goals, ALLOWED_OPTIONS.creator_goals)) return "Select at least one creator goal.";
    if (!isValidMulti(p.creator_challenges, ALLOWED_OPTIONS.creator_challenges)) return "Select at least one challenge.";
    if (ALLOWED_OPTIONS.start_timeline.indexOf(p.start_timeline) === -1) return "Invalid start_timeline.";
    if (ALLOWED_OPTIONS.investment_readiness_creator.indexOf(p.investment_readiness) === -1) return "Invalid investment_readiness.";
    if (p.channel_url && !isValidUrl(p.channel_url)) return "Invalid optional YouTube URL.";
    if (!p.booking_date || !p.booking_time) return "Booking date and time are required.";
  }

  if (st === "channel_audit") {
    if (ALLOWED_OPTIONS.audit_subscribers.indexOf(p.audit_subscribers) === -1) return "Invalid audit_subscribers.";
    if (ALLOWED_OPTIONS.audit_content_type.indexOf(p.audit_content_type) === -1) return "Invalid audit_content_type.";
    if (!isValidMulti(p.audit_problems, ALLOWED_OPTIONS.audit_problems)) return "Select at least one problem.";
    if (!isValidMulti(p.audit_focus, ALLOWED_OPTIONS.audit_focus)) return "Select at least one audit focus.";
    if (!isValidUrl(p.channel_url)) return "Valid YouTube Channel Link is required.";
  }

  return null;
}

function buildLeadRow(p, slotInfo, bookingStatus, timezone, submittedAt) {
  return [
    safeCell(p.request_id),
    safeCell(submittedAt),
    safeCell(p.service_type),
    safeCell(p.full_name),
    safeCell(p.email),
    safeCell(p.whatsapp_e164),
    safeCell(p.business_type || ""),
    safeCell(p.business_offer || ""),
    safeCell(p.monthly_revenue || ""),
    safeCell(p.business_yt_status || ""),
    safeCell(formatMulti(p.business_goals)),
    safeCell(p.creator_status || ""),
    safeCell(p.creator_subscribers || ""),
    safeCell(p.creator_content_type || ""),
    safeCell(formatMulti(p.creator_goals)),
    safeCell(formatMulti(p.creator_challenges)),
    safeCell(p.start_timeline || ""),
    safeCell(p.investment_readiness || ""),
    safeCell(p.audit_subscribers || ""),
    safeCell(p.audit_content_type || ""),
    safeCell(formatMulti(p.audit_problems)),
    safeCell(formatMulti(p.audit_focus)),
    safeCell(p.channel_url || ""),
    safeCell(slotInfo ? slotInfo.date : ""),
    safeCell(slotInfo ? slotInfo.time : ""),
    safeCell(slotInfo ? timezone : ""),
    safeCell(slotInfo ? slotInfo.key : ""),
    safeCell(bookingStatus),
    "New",
    "",
    "",
    "",
    "",
  ];
}

function findRowByRequestId(leadsSheet, requestId) {
  const rows = leadsSheet.getDataRange().getDisplayValues();
  if (rows.length <= 1) return null;
  const headers = rows[0];
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0] || "").trim() === String(requestId).trim()) {
      const obj = {};
      headers.forEach(function (h, idx) {
        obj[h] = rows[i][idx];
      });
      return obj;
    }
  }
  return null;
}

function isMatchingPayload(existingRow, payload) {
  return (
    String(existingRow[COL.SERVICE_TYPE] || "").trim() === String(payload.service_type || "").trim() &&
    String(existingRow[COL.EMAIL] || "").trim().toLowerCase() === String(payload.email || "").trim().toLowerCase() &&
    String(existingRow[COL.WHATSAPP] || "").trim() === String(payload.whatsapp_e164 || "").trim()
  );
}

function isValidMulti(arr, allowed) {
  if (!Array.isArray(arr) || arr.length === 0) return false;
  return arr.every(function (v) {
    return allowed.indexOf(v) !== -1;
  });
}

function isValidUrl(val) {
  const s = String(val || "").trim();
  return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/i.test(s) || /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(s);
}

function formatMulti(val) {
  if (!Array.isArray(val) || val.length === 0) return "";
  return val.join(" | ");
}

/**
 * Prevent spreadsheet formula injection (=, +, -, @, tab, CR) and force plain text for +91/dates.
 */
function safeCell(val) {
  const s = String(val == null ? "" : val).trim();
  if (!s) return "";
  if (/^[=+\-@\t\r]/.test(s) || /^\d{4}-\d{2}-\d{2}/.test(s) || /^\d{2}:\d{2}$/.test(s)) {
    return "'" + s;
  }
  return s;
}

function getCurrentISTInfo(timezone) {
  const now = new Date();
  const dateStr = Utilities.formatDate(now, timezone, "yyyy-MM-dd");
  const hh = parseInt(Utilities.formatDate(now, timezone, "HH"), 10);
  const mm = parseInt(Utilities.formatDate(now, timezone, "mm"), 10);
  return { dateStr: dateStr, minutesOfDay: hh * 60 + mm };
}

function hhmmToMinutes(str) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(str || "").trim());
  if (!m) return null;
  const h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

function minutesToHhmm(totalMin) {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
}

function format12Hour(hhmm) {
  const parts = hhmm.split(":");
  const h = parseInt(parts[0], 10);
  const m = parts[1];
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return (h12 < 10 ? "0" : "") + h12 + ":" + m + " " + suffix;
}

function parseYmdUtc(ymd) {
  const p = ymd.split("-").map(Number);
  return new Date(Date.UTC(p[0], p[1] - 1, p[2], 12, 0, 0));
}

function addDaysToYmd(ymd, days) {
  const dt = parseYmdUtc(ymd);
  dt.setUTCDate(dt.getUTCDate() + days);
  const y = dt.getUTCFullYear();
  const m = dt.getUTCMonth() + 1;
  const d = dt.getUTCDate();
  return y + "-" + (m < 10 ? "0" : "") + m + "-" + (d < 10 ? "0" : "") + d;
}

function daysBetweenYmd(startYmd, endYmd) {
  const a = parseYmdUtc(startYmd).getTime();
  const b = parseYmdUtc(endYmd).getTime();
  return Math.round((b - a) / 86400000);
}

function getIsoWeekday(ymd) {
  const day = parseYmdUtc(ymd).getUTCDay(); // 0=Sun..6=Sat
  return day === 0 ? 7 : day;
}

function formatDisplayDate(ymd) {
  const dt = parseYmdUtc(ymd);
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return days[dt.getUTCDay()] + ", " + dt.getUTCDate() + " " + months[dt.getUTCMonth()] + " " + dt.getUTCFullYear();
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

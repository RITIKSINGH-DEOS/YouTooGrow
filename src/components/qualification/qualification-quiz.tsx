"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import {
  BRANCH_META,
  COUNTRY_DIAL_OPTIONS,
  isValidChannelUrl,
  isValidWhatsApp,
  normalizeWhatsApp,
  QuizOption,
  SERVICE_SELECTION_OPTIONS,
  ServiceType,
  validateEmail,
} from "@/data/qualification-quiz.data";
import type {
  BookingApiResponse,
  CalendarDayInfo,
  CalendarOverviewResponse,
  DateAvailabilityResponse,
  SlotAvailabilityItem,
} from "@/lib/apps-script-client";
import { BookingDateStep, BookingTimeStep } from "./booking-step";
import { QuizSuccess } from "./quiz-success";

type Stage = "service" | "questions" | "booking_date" | "booking_time" | "success";

function generateRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function QualificationQuiz() {
  const [stage, setStage] = useState<Stage>("service");
  const [serviceType, setServiceType] = useState<ServiceType | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);

  // Answers stored cleanly by field ID (string for single/text/email/url, string[] for multi)
  const [fieldValues, setFieldValues] = useState<Record<string, string | string[]>>({});
  const [dialCode, setDialCode] = useState("+91");
  const [whatsappDigits, setWhatsappDigits] = useState("");
  const [stepError, setStepError] = useState<string | null>(null);

  // Scheduling & submission states
  const [calendarDates, setCalendarDates] = useState<CalendarDayInfo[]>([]);
  const [calendarLoading, setCalendarLoading] = useState(false);
  const [calendarError, setCalendarError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState("");

  const [slots, setSlots] = useState<SlotAvailabilityItem[]>([]);
  const [displayDate, setDisplayDate] = useState<string | undefined>(undefined);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotError, setSlotError] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedSlot, setConfirmedSlot] = useState<{
    displayDate?: string | null;
    displayTime?: string | null;
  }>({});

  const pendingRequestIdRef = useRef<string>(generateRequestId());

  const activeBranch = serviceType ? BRANCH_META[serviceType] : null;
  const activeQuestion =
    stage === "questions" && activeBranch ? activeBranch.questions[questionIndex] : null;

  const rotateRequestId = useCallback(() => {
    pendingRequestIdRef.current = generateRequestId();
  }, []);

  // Compute accurate progress bar width across entire selected journey
  const progressPercentage = (() => {
    if (stage === "success") return 100;
    if (stage === "service" || !activeBranch) return 6;
    const totalSteps = activeBranch.questions.length + (activeBranch.hasBooking ? 3 : 1);
    let completed = 1;
    if (stage === "questions") completed += questionIndex;
    else if (stage === "booking_date") completed += activeBranch.questions.length;
    else if (stage === "booking_time") completed += activeBranch.questions.length + 1;
    return Math.min(96, Math.round((completed / totalSteps) * 100));
  })();

  const fetchCalendar = useCallback(async () => {
    setCalendarLoading(true);
    setCalendarError(null);
    try {
      const res = await fetch("/api/availability?mode=calendar", { cache: "no-store" });
      const data = (await res.json()) as CalendarOverviewResponse;
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not load available dates.");
      }
      setCalendarDates(data.dates || []);
      setSelectedDate((prev) => {
        if (prev && data.dates?.some((d) => d.date === prev && d.enabled)) return prev;
        const firstOpen = data.dates?.find((d) => d.enabled);
        return firstOpen ? firstOpen.date : "";
      });
    } catch (err) {
      setCalendarError(err instanceof Error ? err.message : "Failed to load availability.");
    } finally {
      setCalendarLoading(false);
    }
  }, []);

  const fetchDateSlots = useCallback(async (dateStr: string) => {
    if (!dateStr) return;
    setSlotsLoading(true);
    setSlotError(null);
    try {
      const res = await fetch(`/api/availability?date=${encodeURIComponent(dateStr)}`, {
        cache: "no-store",
      });
      const data = (await res.json()) as DateAvailabilityResponse;
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not load time slots.");
      }
      setSlots(data.slots || []);
      setDisplayDate(data.displayDate);
      setSelectedTime((prev) => {
        if (prev && data.slots?.some((s) => s.time === prev && s.available)) return prev;
        return "";
      });
    } catch (err) {
      setSlotError(err instanceof Error ? err.message : "Failed to load time slots.");
    } finally {
      setSlotsLoading(false);
    }
  }, []);

  const buildPayload = useCallback((): Record<string, unknown> => {
    const cleanUrl =
      typeof fieldValues.channel_url === "string" ? fieldValues.channel_url.trim() : "";

    return {
      request_id: pendingRequestIdRef.current,
      service_type: serviceType,
      full_name:
        typeof fieldValues.full_name === "string" ? fieldValues.full_name.trim() : "",
      email: typeof fieldValues.email === "string" ? fieldValues.email.trim() : "",
      whatsapp_e164: normalizeWhatsApp(dialCode, whatsappDigits),
      business_type: fieldValues.business_type || "",
      business_offer: fieldValues.business_offer || "",
      monthly_revenue: fieldValues.monthly_revenue || "",
      business_yt_status: fieldValues.business_yt_status || "",
      business_goals: fieldValues.business_goals || [],
      creator_status: fieldValues.creator_status || "",
      creator_subscribers: fieldValues.creator_subscribers || "",
      creator_content_type: fieldValues.creator_content_type || "",
      creator_goals: fieldValues.creator_goals || [],
      creator_challenges: fieldValues.creator_challenges || [],
      start_timeline: fieldValues.start_timeline || "",
      investment_readiness: fieldValues.investment_readiness || "",
      audit_subscribers: fieldValues.audit_subscribers || "",
      audit_content_type: fieldValues.audit_content_type || "",
      audit_problems: fieldValues.audit_problems || [],
      audit_focus: fieldValues.audit_focus || [],
      channel_url: cleanUrl,
      booking_date: activeBranch?.hasBooking ? selectedDate : "",
      booking_time: activeBranch?.hasBooking ? selectedTime : "",
    };
  }, [
    activeBranch?.hasBooking,
    dialCode,
    fieldValues,
    selectedDate,
    selectedTime,
    serviceType,
    whatsappDigits,
  ]);

  const submitApplication = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError(null);
    setStepError(null);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildPayload()),
      });
      const data = (await res.json()) as BookingApiResponse;

      if (res.status === 409 || data.status === "SLOT_TAKEN") {
        setSubmitError(
          data.error || "This time slot is no longer available. Please select another slot."
        );
        setSelectedTime("");
        rotateRequestId();
        await fetchDateSlots(selectedDate);
        return;
      }

      if (!res.ok || !data.ok) {
        if (data.status === "VALIDATION_ERROR" || data.status === "INVALID_SLOT") {
          rotateRequestId();
        }
        const message =
          data.error || "Could not confirm your request right now. Please retry.";
        if (stage === "booking_time") {
          setSubmitError(message);
        } else {
          setStepError(message);
        }
        return;
      }

      setConfirmedSlot({
        displayDate: data.displayDate,
        displayTime: data.displayTime,
      });
      setStage("success");
    } catch {
      const msg = "Network error while saving your request. Please retry.";
      if (stage === "booking_time") setSubmitError(msg);
      else setStepError(msg);
    } finally {
      setIsSubmitting(false);
    }
  }, [
    buildPayload,
    fetchDateSlots,
    isSubmitting,
    rotateRequestId,
    selectedDate,
    stage,
  ]);

  const validateCurrentQuestion = useCallback((): string | null => {
    if (!activeQuestion) return null;
    const raw = fieldValues[activeQuestion.field];

    if (activeQuestion.kind === "single") {
      if (typeof raw !== "string" || !raw) return "Please select one option to continue.";
      return null;
    }

    if (activeQuestion.kind === "multi") {
      if (!Array.isArray(raw) || raw.length === 0) {
        return "Please select at least one option to continue.";
      }
      return null;
    }

    if (activeQuestion.kind === "text") {
      const val = typeof raw === "string" ? raw.trim() : "";
      if (val.length < 2) return "Please enter your full name.";
      return null;
    }

    if (activeQuestion.kind === "email") {
      const val = typeof raw === "string" ? raw.trim() : "";
      if (!validateEmail(val)) return "Please enter a valid email address.";
      return null;
    }

    if (activeQuestion.kind === "whatsapp") {
      if (!isValidWhatsApp(dialCode, whatsappDigits)) {
        return dialCode === "+91"
          ? "Please enter a valid 10-digit Indian mobile number."
          : "Please enter a valid mobile number for the selected country.";
      }
      return null;
    }

    if (activeQuestion.kind === "url") {
      const val = typeof raw === "string" ? raw.trim() : "";
      if (!isValidChannelUrl(val, activeQuestion.required)) {
        return activeQuestion.required
          ? "Please paste a valid YouTube channel link."
          : "Please paste a valid YouTube URL or leave this field blank.";
      }
      return null;
    }

    return null;
  }, [activeQuestion, dialCode, fieldValues, whatsappDigits]);

  const handleNext = useCallback(async () => {
    if (isSubmitting) return;
    setStepError(null);

    if (stage === "service") {
      if (!serviceType) {
        setStepError("Please choose a service option to continue.");
        return;
      }
      setQuestionIndex(0);
      setStage("questions");
      return;
    }

    if (stage === "questions" && activeBranch && activeQuestion) {
      const err = validateCurrentQuestion();
      if (err) {
        setStepError(err);
        return;
      }

      const isLastQuestion = questionIndex === activeBranch.questions.length - 1;
      if (!isLastQuestion) {
        setQuestionIndex((prev) => prev + 1);
        return;
      }

      if (activeBranch.hasBooking) {
        setStage("booking_date");
        await fetchCalendar();
      } else {
        await submitApplication();
      }
    }
  }, [
    activeBranch,
    activeQuestion,
    fetchCalendar,
    isSubmitting,
    questionIndex,
    serviceType,
    stage,
    submitApplication,
    validateCurrentQuestion,
  ]);

  const handlePrevious = () => {
    if (isSubmitting) return;
    setStepError(null);
    setSubmitError(null);

    if (stage === "questions") {
      if (questionIndex > 0) {
        setQuestionIndex((prev) => prev - 1);
      } else {
        setStage("service");
      }
      return;
    }

    if (stage === "booking_date" && activeBranch) {
      setQuestionIndex(activeBranch.questions.length - 1);
      setStage("questions");
      return;
    }

    if (stage === "booking_time") {
      setStage("booking_date");
      fetchCalendar();
    }
  };

  const handleSelectServiceOption = useCallback(
    (opt: QuizOption) => {
      if (!opt.serviceValue) return;
      setStepError(null);
      rotateRequestId();
      setServiceType(opt.serviceValue);
    },
    [rotateRequestId]
  );

  const handleSelectQuestionOption = useCallback(
    (opt: QuizOption) => {
      if (!activeQuestion) return;
      setStepError(null);
      rotateRequestId();

      if (activeQuestion.kind === "single") {
        setFieldValues((prev) => ({ ...prev, [activeQuestion.field]: opt.label }));
      } else if (activeQuestion.kind === "multi") {
        setFieldValues((prev) => {
          const existing = Array.isArray(prev[activeQuestion.field])
            ? (prev[activeQuestion.field] as string[])
            : [];
          const next = existing.includes(opt.label)
            ? existing.filter((v) => v !== opt.label)
            : [...existing, opt.label];
          return { ...prev, [activeQuestion.field]: next };
        });
      }
    },
    [activeQuestion, rotateRequestId]
  );

  // Keyboard support: A..H selects choices, Enter advances when valid
  useEffect(() => {
    if (stage === "success" || stage === "booking_date" || stage === "booking_time") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT");

      if (e.key === "Enter") {
        if (target?.tagName === "BUTTON") return;
        e.preventDefault();
        handleNext();
        return;
      }

      if (isTyping) return;

      const pressed = e.key.toUpperCase();
      if (stage === "service") {
        const matched = SERVICE_SELECTION_OPTIONS.find((o) => o.id === pressed);
        if (matched) handleSelectServiceOption(matched);
      } else if (stage === "questions" && activeQuestion?.options) {
        const matched = activeQuestion.options.find((o) => o.id === pressed);
        if (matched) handleSelectQuestionOption(matched);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeQuestion, handleNext, handleSelectQuestionOption, handleSelectServiceOption, stage]);

  // Header metadata inside card
  const eyebrowText = (() => {
    if (stage === "service" || !serviceType) return "SERVICE SELECTION";
    if (stage === "booking_date" || stage === "booking_time") {
      return "BUSINESS + CREATOR GROWTH";
    }
    if (stage === "success") {
      return serviceType === "channel_audit" ? "CHANNEL AUDIT" : "BUSINESS + CREATOR GROWTH";
    }
    return BRANCH_META[serviceType].eyebrow;
  })();

  const stepCounterText = (() => {
    if (stage === "service") return "STEP 01 / SELECT SERVICE";
    if (stage === "questions" && activeBranch) {
      return `QUESTION ${questionIndex + 1} OF ${activeBranch.questions.length}`;
    }
    if (stage === "booking_date") return "BOOKING / STEP 1 OF 2";
    if (stage === "booking_time") return "BOOKING / STEP 2 OF 2";
    return "SUCCESS";
  })();

  const canProceedQuestion = (() => {
    if (!activeQuestion) return false;
    if (!activeQuestion.required) return true;
    const raw = fieldValues[activeQuestion.field];
    if (activeQuestion.kind === "single") return typeof raw === "string" && raw.length > 0;
    if (activeQuestion.kind === "multi") return Array.isArray(raw) && raw.length > 0;
    if (activeQuestion.kind === "whatsapp") return whatsappDigits.trim().length > 0;
    return typeof raw === "string" && raw.trim().length > 0;
  })();

  return (
    <section
      className="pt-12 sm:pt-16 md:pt-20 pb-6 sm:pb-8 md:pb-10 relative overflow-hidden"
      id="strategy-call"
    >
      {/* Background Subtle Crimson Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-[radial-gradient(ellipse_at_center,rgba(255,38,38,0.12)_0%,rgba(255,38,38,0.02)_55%,transparent_75%)] blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff2626] block mb-2">
            Priority Qualification
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#f7f4ef] tracking-tight mb-2 sm:mb-3">
            Book Your{" "}
            <span className="font-serif italic font-normal text-[#ff2626]">
              Strategy Call
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-[#aaa6a0] leading-relaxed">
            Choose your YouTube goal below to qualify and lock your strategy session or request a channel audit.
          </p>
        </div>

        {/* Interactive Dark Glass Quiz Container with 1px Gradient Rim */}
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-white/15 via-white/[0.06] to-white/[0.02] shadow-[0_25px_65px_rgba(0,0,0,0.9),0_0_50px_rgba(255,38,38,0.06)]">
          <div className="relative rounded-[15px] bg-gradient-to-b from-[#111113] via-[#0c0c0d] to-[#09090a] overflow-hidden">
            {/* Top Subtle Spotlight */}
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-32 bg-[#ff2626]/[0.07] rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Crimson Progress Bar */}
            <div className="h-1 bg-white/[0.06] w-full absolute top-0 inset-x-0 z-10">
              <div
                className="h-full bg-gradient-to-r from-[#d90808] via-[#ff2626] to-[#ff5c5c] shadow-[0_0_12px_rgba(255,38,38,0.7)] transition-all duration-300 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <div className="relative z-10 p-6 sm:p-10 md:p-12">
              {/* Top Brand & Step Header Row */}
              <div className="flex items-start justify-between gap-4 mb-7 sm:mb-8">
                <div>
                  <span className="block text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#f7f4ef]">
                    YOUTOOGROW
                  </span>
                  <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff3b3b] mt-1">
                    {eyebrowText}
                  </span>
                </div>
                <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-[#8a857e] pt-0.5 text-right shrink-0">
                  {stepCounterText}
                </span>
              </div>

              {/* STAGE 1: SERVICE SELECTION */}
              {stage === "service" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <div className="flex items-start gap-3 mb-2">
                      <span className="w-6 h-6 rounded-md bg-[#ff2626] text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-1 shadow-sm shadow-[#ff2626]/30">
                        1
                      </span>
                      <h3 className="text-xl sm:text-2xl md:text-[28px] font-semibold text-[#f7f4ef] tracking-tight leading-snug">
                        What would you like us to help you with?
                        <span className="text-[#ff2626] ml-1">*</span>
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#8a857e] ml-9">
                      Choose the service that best matches your YouTube goals.
                    </p>
                  </div>

                  <div className="space-y-3 pt-1">
                    {SERVICE_SELECTION_OPTIONS.map((opt) => {
                      const isSelected = serviceType === opt.serviceValue;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectServiceOption(opt)}
                          className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                            isSelected
                              ? "border-[#ff2626] bg-[#ff2626]/10 text-white shadow-[0_0_20px_rgba(255,38,38,0.22)]"
                              : "border-white/[0.08] bg-[#141416] hover:border-white/20 hover:bg-[#19191c] text-[#e0deda]"
                          }`}
                        >
                          <div className="flex items-center gap-3.5 sm:gap-4">
                            <span
                              className={`w-7 h-7 rounded-lg border text-xs font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? "border-[#ff2626] bg-[#ff2626] text-white"
                                  : "border-white/10 bg-white/[0.04] text-[#8e8a84] group-hover:border-white/30 group-hover:text-white"
                              }`}
                            >
                              {opt.id}
                            </span>
                            <div>
                              <span className="text-sm sm:text-base font-semibold block leading-tight">
                                {opt.label}
                              </span>
                              {opt.sublabel && (
                                <span className="text-xs text-[#8a857e] mt-1 block leading-normal">
                                  {opt.sublabel}
                                </span>
                              )}
                            </div>
                          </div>

                          <div
                            className={`w-4 h-4 rounded-full border transition-all flex items-center justify-center shrink-0 ml-3 ${
                              isSelected
                                ? "border-[#ff2626] bg-[#ff2626]"
                                : "border-white/20 group-hover:border-white/40"
                            }`}
                          >
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {stepError && <p className="text-xs text-[#ff6b6b]">{stepError}</p>}

                  <div className="pt-4 border-t border-white/[0.06] space-y-3">
                    <p className="text-[11px] text-[#78746e]">
                      Choose one service. Each option opens its own form.
                    </p>
                    <div className="flex items-center justify-end">
                      <button
                        type="button"
                        disabled={!serviceType}
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-b from-[#ff3333] via-[#ff2626] to-[#d90808] hover:brightness-110 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-[0_6px_20px_rgba(255,38,38,0.3)]"
                      >
                        <span>NEXT</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 2: BRANCH-SPECIFIC QUESTIONS */}
              {stage === "questions" && activeQuestion && activeBranch && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <div className="flex items-start gap-3 mb-2">
                      <span className="w-6 h-6 rounded-md bg-[#ff2626] text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-1 shadow-sm shadow-[#ff2626]/30">
                        {activeQuestion.id}
                      </span>
                      <h3 className="text-xl sm:text-2xl md:text-[26px] font-semibold text-[#f7f4ef] tracking-tight leading-snug">
                        {activeQuestion.question}
                        {activeQuestion.required && <span className="text-[#ff2626] ml-1">*</span>}
                      </h3>
                    </div>
                    {activeQuestion.hint && (
                      <p className="text-xs sm:text-sm text-[#8a857e] ml-9">
                        {activeQuestion.hint}
                      </p>
                    )}
                  </div>

                  {/* Single or Multi Select Options */}
                  {(activeQuestion.kind === "single" || activeQuestion.kind === "multi") &&
                    activeQuestion.options && (
                      <div className="space-y-2.5 pt-1">
                        {activeQuestion.options.map((opt) => {
                          const currentVal = fieldValues[activeQuestion.field];
                          const isSelected =
                            activeQuestion.kind === "single"
                              ? currentVal === opt.label
                              : Array.isArray(currentVal) && currentVal.includes(opt.label);

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectQuestionOption(opt)}
                              className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                                isSelected
                                  ? "border-[#ff2626] bg-[#ff2626]/10 text-white shadow-[0_0_18px_rgba(255,38,38,0.2)]"
                                  : "border-white/[0.08] bg-[#141416] hover:border-white/20 hover:bg-[#19191c] text-[#e0deda]"
                              }`}
                            >
                              <div className="flex items-center gap-3.5">
                                <span
                                  className={`w-7 h-7 rounded-lg border text-xs font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${
                                    isSelected
                                      ? "border-[#ff2626] bg-[#ff2626] text-white"
                                      : "border-white/10 bg-white/[0.04] text-[#8e8a84] group-hover:border-white/30 group-hover:text-white"
                                  }`}
                                >
                                  {opt.id}
                                </span>
                                <span className="text-sm sm:text-[15px] font-semibold leading-snug">
                                  {opt.label}
                                </span>
                              </div>

                              {activeQuestion.kind === "multi" ? (
                                <div
                                  className={`w-4 h-4 rounded-[4px] border transition-all flex items-center justify-center shrink-0 ml-3 ${
                                    isSelected
                                      ? "border-[#ff2626] bg-[#ff2626] text-white"
                                      : "border-white/20 group-hover:border-white/40"
                                  }`}
                                >
                                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>
                              ) : (
                                <div
                                  className={`w-4 h-4 rounded-full border transition-all flex items-center justify-center shrink-0 ml-3 ${
                                    isSelected
                                      ? "border-[#ff2626] bg-[#ff2626]"
                                      : "border-white/20 group-hover:border-white/40"
                                  }`}
                                >
                                  {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                  {/* Text / Email / URL Inputs */}
                  {(activeQuestion.kind === "text" ||
                    activeQuestion.kind === "email" ||
                    activeQuestion.kind === "url") && (
                    <div className="pt-2">
                      <input
                        autoFocus
                        type={activeQuestion.kind === "email" ? "email" : "text"}
                        placeholder={activeQuestion.placeholder}
                        value={
                          typeof fieldValues[activeQuestion.field] === "string"
                            ? (fieldValues[activeQuestion.field] as string)
                            : ""
                        }
                        onChange={(e) => {
                          setStepError(null);
                          rotateRequestId();
                          const value = e.target.value;
                          setFieldValues((prev) => ({
                            ...prev,
                            [activeQuestion.field]: value,
                          }));
                        }}
                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-[#141416] border border-white/[0.1] text-[#f7f4ef] placeholder-[#68645e] text-sm sm:text-base focus:outline-none focus:border-[#ff2626] focus:ring-2 focus:ring-[#ff2626]/20 transition-all"
                      />
                    </div>
                  )}

                  {/* WhatsApp Input with +91 Default & International Country Selector */}
                  {activeQuestion.kind === "whatsapp" && (
                    <div className="pt-2 space-y-2.5">
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <select
                          aria-label="Country dial code"
                          value={dialCode}
                          onChange={(e) => {
                            setStepError(null);
                            rotateRequestId();
                            setDialCode(e.target.value);
                          }}
                          className="sm:w-48 px-3.5 py-3.5 sm:py-4 rounded-xl bg-[#141416] border border-white/[0.1] text-[#f7f4ef] text-sm focus:outline-none focus:border-[#ff2626] focus:ring-2 focus:ring-[#ff2626]/20 transition-all"
                        >
                          {COUNTRY_DIAL_OPTIONS.map((c) => (
                            <option key={c.code} value={c.dial} className="bg-[#141416] text-white">
                              {c.label}
                            </option>
                          ))}
                        </select>

                        <input
                          autoFocus
                          type="tel"
                          inputMode="tel"
                          placeholder={activeQuestion.placeholder}
                          value={whatsappDigits}
                          onChange={(e) => {
                            setStepError(null);
                            rotateRequestId();
                            setWhatsappDigits(e.target.value);
                          }}
                          className="flex-1 px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-[#141416] border border-white/[0.1] text-[#f7f4ef] placeholder-[#68645e] text-sm sm:text-base focus:outline-none focus:border-[#ff2626] focus:ring-2 focus:ring-[#ff2626]/20 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {stepError && (
                    <p role="alert" className="text-xs sm:text-sm text-[#ff6b6b]">
                      {stepError}
                    </p>
                  )}

                  {/* Footer Controls */}
                  <div className="pt-4 border-t border-white/[0.06] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#78746e]">
                      <span>
                        {activeQuestion.kind === "multi"
                          ? "Required / Select all that apply."
                          : activeQuestion.kind === "single"
                            ? "Required / Select one option."
                            : activeQuestion.required
                              ? "Required field"
                              : "Optional field — click Continue to proceed or skip."}
                      </span>
                      {(activeQuestion.kind === "single" || activeQuestion.kind === "multi") &&
                        activeQuestion.options && (
                          <span className="hidden sm:inline text-[#5b5853]">
                            Press {activeQuestion.options[0].id}–
                            {activeQuestion.options[activeQuestion.options.length - 1].id} or click
                          </span>
                        )}
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={handlePrevious}
                        className="inline-flex items-center gap-1.5 text-xs text-[#8a857e] hover:text-white disabled:opacity-40 transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Previous</span>
                      </button>

                      <button
                        type="button"
                        disabled={!canProceedQuestion || isSubmitting}
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-b from-[#ff3333] via-[#ff2626] to-[#d90808] hover:brightness-110 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-[0_6px_20px_rgba(255,38,38,0.3)]"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>SUBMITTING...</span>
                          </>
                        ) : (
                          <>
                            <span>{activeQuestion.ctaLabel || "NEXT"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 3: BOOKING DATE (BUSINESS + CREATOR GROWTH) */}
              {stage === "booking_date" && (
                <BookingDateStep
                  selectedDate={selectedDate}
                  onSelectDate={(ymd) => {
                    rotateRequestId();
                    setSelectedDate(ymd);
                    setSelectedTime("");
                    setSubmitError(null);
                  }}
                  calendarDates={calendarDates}
                  loading={calendarLoading}
                  error={calendarError}
                  onRetryLoad={fetchCalendar}
                  onPrev={handlePrevious}
                  onNext={async () => {
                    if (!selectedDate) return;
                    setSubmitError(null);
                    setStage("booking_time");
                    await fetchDateSlots(selectedDate);
                  }}
                />
              )}

              {/* STAGE 4: BOOKING TIME (BUSINESS + CREATOR GROWTH) */}
              {stage === "booking_time" && (
                <BookingTimeStep
                  selectedDate={selectedDate}
                  displayDate={displayDate}
                  selectedTime={selectedTime}
                  onSelectTime={(hhmm) => {
                    rotateRequestId();
                    setSubmitError(null);
                    setSelectedTime(hhmm);
                  }}
                  slots={slots}
                  loadingSlots={slotsLoading}
                  slotError={slotError}
                  submitError={submitError}
                  isSubmitting={isSubmitting}
                  onRefreshSlots={() => fetchDateSlots(selectedDate)}
                  onPrev={handlePrevious}
                  onConfirm={submitApplication}
                />
              )}

              {/* STAGE 5: SUCCESS SCREEN */}
              {stage === "success" && serviceType && (
                <QuizSuccess
                  serviceType={serviceType}
                  displayDate={confirmedSlot.displayDate}
                  displayTime={confirmedSlot.displayTime}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

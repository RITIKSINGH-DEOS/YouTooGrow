"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Loader2, RefreshCw } from "lucide-react";
import type { CalendarDayInfo, SlotAvailabilityItem } from "@/lib/apps-script-client";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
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
];

function formatFullDisplayDate(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return `${days[dt.getUTCDay()]}, ${d} ${MONTH_NAMES[m - 1]} ${y}`;
}

interface BookingDateStepProps {
  selectedDate: string;
  onSelectDate: (ymd: string) => void;
  calendarDates: CalendarDayInfo[];
  loading: boolean;
  error: string | null;
  onRetryLoad: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function BookingDateStep({
  selectedDate,
  onSelectDate,
  calendarDates,
  loading,
  error,
  onRetryLoad,
  onPrev,
  onNext,
}: BookingDateStepProps) {
  const availableMonths = useMemo(() => {
    const seen = new Set<string>();
    const list: { year: number; monthIndex: number; key: string }[] = [];
    for (const item of calendarDates) {
      const [y, m] = item.date.split("-").map(Number);
      const key = `${y}-${m}`;
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ year: y, monthIndex: m - 1, key });
      }
    }
    if (list.length === 0) {
      const now = new Date();
      list.push({
        year: now.getFullYear(),
        monthIndex: now.getMonth(),
        key: `${now.getFullYear()}-${now.getMonth() + 1}`,
      });
    }
    return list;
  }, [calendarDates]);

  const [monthCursor, setMonthCursor] = useState(0);

  useEffect(() => {
    if (!selectedDate) return;
    const [y, m] = selectedDate.split("-").map(Number);
    const targetKey = `${y}-${m}`;
    const idx = availableMonths.findIndex((item) => item.key === targetKey);
    if (idx !== -1) setMonthCursor(idx);
  }, [availableMonths, selectedDate]);

  const activeMonth = availableMonths[Math.min(monthCursor, availableMonths.length - 1)];

  const dayLookup = useMemo(() => {
    const map = new Map<string, CalendarDayInfo>();
    calendarDates.forEach((d) => map.set(d.date, d));
    return map;
  }, [calendarDates]);

  const gridCells = useMemo(() => {
    const { year, monthIndex } = activeMonth;
    const firstUtc = new Date(Date.UTC(year, monthIndex, 1, 12, 0, 0));
    const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0, 12, 0, 0)).getUTCDate();
    const firstDayMon0 = (firstUtc.getUTCDay() + 6) % 7; // Mon=0..Sun=6

    const cells: ({ day: number; ymd: string; info?: CalendarDayInfo } | null)[] = [];
    for (let i = 0; i < firstDayMon0; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(monthIndex + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      const ymd = `${year}-${mm}-${dd}`;
      cells.push({ day: d, ymd, info: dayLookup.get(ymd) });
    }
    return cells;
  }, [activeMonth, dayLookup]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h3 className="text-xl sm:text-2xl md:text-[28px] font-semibold text-[#f7f4ef] tracking-tight leading-snug mb-1.5">
          Book Your YouTube Strategy Call
        </h3>
        <p className="text-xs sm:text-sm text-[#8a857e]">
          Choose a convenient date. Our team will call you on the phone number you provided.
        </p>
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-[#141416] p-4 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className="text-sm sm:text-base font-semibold text-[#f7f4ef]">Select a date</span>
          <span className="text-[11px] font-mono text-[#7e7a74] uppercase tracking-wider">
            IST · Asia/Kolkata
          </span>
        </div>

        {/* Month Header */}
        <div className="flex items-center justify-center gap-6 mb-5">
          <button
            type="button"
            disabled={monthCursor <= 0}
            onClick={() => setMonthCursor((c) => Math.max(0, c - 1))}
            aria-label="Previous month"
            className="p-1.5 rounded-lg text-[#a5a19b] hover:text-white hover:bg-white/[0.06] disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm sm:text-base font-semibold text-[#f7f4ef] min-w-[140px] text-center">
            {MONTH_NAMES[activeMonth.monthIndex]} {activeMonth.year}
          </span>
          <button
            type="button"
            disabled={monthCursor >= availableMonths.length - 1}
            onClick={() => setMonthCursor((c) => Math.min(availableMonths.length - 1, c + 1))}
            aria-label="Next month"
            className="p-1.5 rounded-lg text-[#a5a19b] hover:text-white hover:bg-white/[0.06] disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="py-14 flex flex-col items-center justify-center gap-3 text-xs text-[#8a857e]">
            <Loader2 className="w-5 h-5 animate-spin text-[#ff2626]" />
            <span>Loading available IST dates...</span>
          </div>
        ) : error ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-xs sm:text-sm text-[#ff6b6b]">{error}</p>
            <button
              type="button"
              onClick={onRetryLoad}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-xs font-semibold text-white transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center mb-2">
              {WEEKDAYS.map((day) => (
                <div key={day} className="text-[11px] font-medium text-[#78746e] py-1">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center">
              {gridCells.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty-${idx}`} className="h-9 sm:h-10" />;
                }

                const isEnabled = Boolean(cell.info?.enabled);
                const isSelected = selectedDate === cell.ymd;

                return (
                  <button
                    key={cell.ymd}
                    type="button"
                    disabled={!isEnabled}
                    onClick={() => isEnabled && onSelectDate(cell.ymd)}
                    aria-pressed={isSelected}
                    className={`h-9 sm:h-10 w-full rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center justify-center ${
                      isSelected
                        ? "bg-[#ff2626] text-white shadow-[0_0_16px_rgba(255,38,38,0.5)]"
                        : isEnabled
                          ? "text-[#f7f4ef] hover:bg-white/[0.08] cursor-pointer"
                          : "text-[#4a4743] cursor-not-allowed"
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="pt-4 border-t border-white/[0.06] space-y-3">
        <p className="text-[11px] text-[#78746e]">
          Live IST schedule availability · Your details stay private and are used only for your strategy call.
        </p>
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 text-xs text-[#8a857e] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={!selectedDate || loading}
            onClick={onNext}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-b from-[#ff3333] via-[#ff2626] to-[#d90808] hover:brightness-110 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-[0_6px_20px_rgba(255,38,38,0.3)]"
          >
            <span>NEXT</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface BookingTimeStepProps {
  selectedDate: string;
  displayDate?: string;
  selectedTime: string;
  onSelectTime: (hhmm: string) => void;
  slots: SlotAvailabilityItem[];
  loadingSlots: boolean;
  slotError: string | null;
  submitError: string | null;
  isSubmitting: boolean;
  onRefreshSlots: () => void;
  onPrev: () => void;
  onConfirm: () => void;
}

export function BookingTimeStep({
  selectedDate,
  displayDate,
  selectedTime,
  onSelectTime,
  slots,
  loadingSlots,
  slotError,
  submitError,
  isSubmitting,
  onRefreshSlots,
  onPrev,
  onConfirm,
}: BookingTimeStepProps) {
  const readableDate = displayDate || (selectedDate ? formatFullDisplayDate(selectedDate) : "");

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h3 className="text-xl sm:text-2xl md:text-[28px] font-semibold text-[#f7f4ef] tracking-tight leading-snug mb-1.5">
          Select your preferred time
        </h3>
        <p className="text-xs sm:text-sm text-[#8a857e]">
          {readableDate} | 30-minute phone call | IST
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-[#ff2626]/45 bg-[#ff2626]/10 px-4 py-3 text-xs sm:text-sm text-[#ff8585] flex items-center justify-between gap-3"
        >
          <span>{submitError}</span>
        </div>
      )}

      {loadingSlots ? (
        <div className="py-16 flex flex-col items-center justify-center gap-3 text-xs text-[#8a857e] rounded-2xl border border-white/[0.08] bg-[#141416]">
          <Loader2 className="w-5 h-5 animate-spin text-[#ff2626]" />
          <span>Checking live IST slots for {readableDate}...</span>
        </div>
      ) : slotError ? (
        <div className="py-10 text-center space-y-3 rounded-2xl border border-white/[0.08] bg-[#141416]">
          <p className="text-xs sm:text-sm text-[#ff6b6b]">{slotError}</p>
          <button
            type="button"
            onClick={onRefreshSlots}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-xs font-semibold text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Slots</span>
          </button>
        </div>
      ) : slots.length === 0 ? (
        <div className="py-10 text-center space-y-3 rounded-2xl border border-white/[0.08] bg-[#141416]">
          <p className="text-xs sm:text-sm text-[#aaa6a0]">
            No remaining slots are open on this date. Please go back and pick another date.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {slots.map((slot) => {
            const isSelected = selectedTime === slot.time && slot.available;

            return (
              <button
                key={slot.slotKey}
                type="button"
                disabled={!slot.available || isSubmitting}
                onClick={() => slot.available && onSelectTime(slot.time)}
                className={`p-3.5 sm:p-4 rounded-xl border text-left transition-all ${
                  !slot.available
                    ? "border-white/[0.05] bg-[#101012]/60 opacity-45 cursor-not-allowed"
                    : isSelected
                      ? "border-[#ff2626] bg-[#ff2626]/12 shadow-[0_0_20px_rgba(255,38,38,0.24)] cursor-pointer"
                      : "border-white/[0.08] bg-[#141416] hover:border-white/25 hover:bg-[#19191d] cursor-pointer"
                }`}
              >
                <span
                  className={`block text-sm font-semibold leading-tight ${
                    !slot.available ? "text-[#6f6b67]" : "text-[#f7f4ef]"
                  }`}
                >
                  {slot.displayTime}
                </span>
                <span
                  className={`block text-[11px] mt-1 font-medium ${
                    isSelected
                      ? "text-[#ff4d4d]"
                      : slot.available
                        ? "text-[#8a857e]"
                        : "text-[#5a5753]"
                  }`}
                >
                  {isSelected ? "Selected" : slot.available ? "Available" : "Booked / unavailable"}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Footer Controls */}
      <div className="pt-4 border-t border-white/[0.06] space-y-3">
        <p className="text-[11px] text-[#78746e]">
          30-minute strategy phone call in IST. Your slot is locked once confirmed.
        </p>
        <div className="flex items-center justify-between">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 text-xs text-[#8a857e] hover:text-white disabled:opacity-40 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={!selectedTime || isSubmitting || loadingSlots}
            onClick={onConfirm}
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-b from-[#ff3333] via-[#ff2626] to-[#d90808] hover:brightness-110 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-[0_6px_22px_rgba(255,38,38,0.35)]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>CONFIRMING...</span>
              </>
            ) : (
              <span>CONFIRM</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

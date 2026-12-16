"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import {
  shortFormShowcaseItems,
  ShortProofCategory,
} from "@/data/shorts-proof.data";

export function ShortsLogoMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#ff2626"
        d="M17.77 10.32c-.77-.32-1.2-.5-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25z"
      />
      <path fill="#ffffff" d="M10 14.65v-5.3L15 12l-5 2.65z" />
    </svg>
  );
}

const categoryBadgeStyles: Record<ShortProofCategory, string> = {
  VIRAL: "border-[#00b67a]/35 bg-[#00b67a]/10 text-[#00d08c]",
  CHANNEL: "border-[#ff2626]/35 bg-[#ff2626]/10 text-[#ff6b6b]",
  HOOK: "border-white/20 bg-white/[0.06] text-[#f7f4ef]",
  DISCOVERY: "border-white/15 bg-white/[0.04] text-[#cfcac0]",
};

/**
 * Editorial Split Interactive Showcase for Short-Form Proof:
 * Left stage renders readable 3:2 real YouTube Studio proof with no Lightbox popup;
 * Right selector steps cleanly across all 18 verified Shorts & channel dashboards.
 */
export function ShortFormProofShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [settledIndex, setSettledIndex] = useState(0);
  const [incomingLoaded, setIncomingLoaded] = useState(false);
  const listContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = shortFormShowcaseItems.length;
  const activeItem = shortFormShowcaseItems[activeIndex];
  const settledItem = shortFormShowcaseItems[settledIndex];
  const isCrossfading = activeIndex !== settledIndex;

  useEffect(() => {
    if (!isCrossfading || !incomingLoaded) return;
    const timer = window.setTimeout(() => {
      setSettledIndex(activeIndex);
      setIncomingLoaded(false);
    }, 430);
    return () => window.clearTimeout(timer);
  }, [isCrossfading, incomingLoaded, activeIndex]);

  const selectIndex = (nextIdx: number) => {
    const normalized = (nextIdx + total) % total;
    if (normalized === activeIndex) return;

    setIncomingLoaded(normalized === settledIndex);
    setActiveIndex(normalized);

    const container = listContainerRef.current;
    const itemEl = itemRefs.current[normalized];
    if (container && itemEl) {
      const itemTop = itemEl.offsetTop;
      const itemBot = itemTop + itemEl.offsetHeight;
      if (itemTop < container.scrollTop) {
        container.scrollTo({ top: itemTop - 4, behavior: "smooth" });
      } else if (itemBot > container.scrollTop + container.clientHeight) {
        container.scrollTo({
          top: itemBot - container.clientHeight + 4,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <div
      data-short-proof-showcase
      className="grid grid-cols-1 lg:grid-cols-[1.58fr_1fr] gap-4 sm:gap-5 items-stretch"
    >
      {/* Left Column: Crisp Landscape YouTube Studio Proof Stage (no click-to-zoom modal) */}
      <div className="rounded-2xl border border-white/[0.1] bg-[#0f0f0f] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.75)] flex flex-col">
        {/* Viewer Top Status Bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/[0.07] bg-[#131316]">
          <div className="flex items-center gap-2 min-w-0">
            <ShortsLogoMark className="w-4 h-4 shrink-0" />
            <span className="text-xs font-semibold text-[#f7f4ef] truncate">
              YouTube Studio &bull; Shorts Telemetry
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-medium text-[#00d08c]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d08c]" />
              Verified
            </span>
          </div>

          <span
            className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold tracking-wider shrink-0 transition-colors duration-300 ${
              categoryBadgeStyles[activeItem.category]
            }`}
          >
            {activeItem.category}
          </span>
        </div>

        {/* High-Resolution 3:2 Studio Capture Stage with zero-flash crossfade */}
        <div className="relative w-full aspect-[3/2] bg-[#0f0f0f] overflow-hidden">
          <Image
            key={`base-${settledItem.id}`}
            src={settledItem.src}
            alt={settledItem.title}
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            priority={settledIndex === 0}
            className={`object-contain transition-all duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isCrossfading && incomingLoaded
                ? "opacity-0 scale-[0.99]"
                : "opacity-100 scale-100"
            }`}
          />

          {isCrossfading && (
            <Image
              key={`next-${activeItem.id}`}
              src={activeItem.src}
              alt={activeItem.title}
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              onLoad={() => {
                window.requestAnimationFrame(() => setIncomingLoaded(true));
              }}
              className={`object-contain transition-all duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                incomingLoaded
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-[0.988]"
              }`}
            />
          )}
        </div>

        {/* Bottom Scannable Metrics Readout Bar */}
        <div className="px-4 py-3 border-t border-white/[0.07] bg-[#0c0c0e] flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div
            key={`pills-${activeItem.id}`}
            className="flex flex-wrap items-center gap-2 sm:gap-2.5 animate-in fade-in duration-300"
          >
            {activeItem.pills.map((pill) => (
              <div
                key={pill.label}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.07] text-[11px]"
              >
                <span className="text-[#8a8680]">{pill.label}:</span>
                <span
                  className={
                    pill.highlight === "green"
                      ? "font-bold text-[#00d08c]"
                      : "font-semibold text-[#f7f4ef]"
                  }
                >
                  {pill.value}
                </span>
              </div>
            ))}
          </div>

          <span className="inline-flex items-center gap-1 text-[10px] text-[#7a7670] ml-auto">
            <ShieldCheck className="w-3 h-3 text-[#00b67a]" />
            <span>
              {String(activeIndex + 1).padStart(2, "0")} / {total}
            </span>
          </span>
        </div>
      </div>

      {/* Right Column: Interactive Proof Index Selector */}
      <div className="relative rounded-2xl border border-white/[0.09] bg-[#101012] overflow-hidden shadow-[0_20px_55px_rgba(0,0,0,0.65)] flex flex-col lg:min-h-0">
        <div className="lg:absolute lg:inset-0 flex flex-col">
          {/* Header with Step Counter + Prev/Next Controls */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/[0.07] bg-[#141417] shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff2626]" />
              <span className="text-xs font-semibold text-[#f7f4ef] tracking-wide">
                {String(activeIndex + 1).padStart(2, "0")} / {total} Verified
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => selectIndex(activeIndex - 1)}
                aria-label="Previous Short-Form proof"
                className="w-7 h-7 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/25 flex items-center justify-center text-[#cfcac0] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => selectIndex(activeIndex + 1)}
                aria-label="Next Short-Form proof"
                className="w-7 h-7 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/25 flex items-center justify-center text-[#cfcac0] hover:text-white transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Scrollable 18-Proof Playlist */}
          <div
            ref={listContainerRef}
            className="flex-1 overflow-y-auto dark-thin-scrollbar divide-y divide-white/[0.06] max-h-[300px] lg:max-h-none"
          >
            {shortFormShowcaseItems.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => selectIndex(idx)}
                  aria-current={isActive ? "true" : undefined}
                  className={`w-full px-4 py-3 text-left transition-all duration-300 ease-out flex items-center justify-between gap-3 border-l-2 ${
                    isActive
                      ? "border-l-[#ff2626] bg-white/[0.055]"
                      : "border-l-transparent hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`text-[12.5px] sm:text-[13px] font-semibold truncate ${
                        isActive ? "text-white" : "text-[#e4e0d8]"
                      }`}
                    >
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#8a8680] truncate mt-0.5">
                      {item.subtitle}
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-md border text-[9.5px] font-semibold tracking-wider shrink-0 ${
                      categoryBadgeStyles[item.category]
                    }`}
                  >
                    {item.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

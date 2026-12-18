"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SHORT_PROOF_SLIDES } from "@/data/shorts-proof.data";

export function ShortsLogoMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M17.77 10.32c-.77-.32-1.2-.5-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25z"
        fill="#FF0033"
      />
      <path d="M10 14.65v-5.3L15 12l-5 2.65z" fill="#FFFFFF" />
    </svg>
  );
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export function ShortFormProofShowcase() {
  const total = SHORT_PROOF_SLIDES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const visibleDotWindow = 5;
  const dotWindowStart = Math.max(0, Math.min(total - visibleDotWindow, activeIndex - 2));
  const dotIndices = Array.from(
    { length: Math.min(visibleDotWindow, total) },
    (_, idx) => dotWindowStart + idx
  );

  return (
    <div className="relative">
      {/* Subtle Crimson Backlight Behind Center Coverflow Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[560px] h-[260px] sm:h-[380px] rounded-full bg-[#ff2626]/[0.07] blur-[95px]"
      />

      {/* 3D Perspective Coverflow Track */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Short-Form Proof Analytics Carousel"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartRef.current = null;
        }}
        className="relative h-[300px] sm:h-[400px] lg:h-[468px] w-full overflow-hidden touch-pan-y select-none [perspective:1200px]"
      >
        {SHORT_PROOF_SLIDES.map((slide, index) => {
          const offset = getCircularOffset(index, activeIndex, total);
          if (Math.abs(offset) > 2) return null;

          const isCenter = offset === 0;
          const isSide = Math.abs(offset) === 1;

          let translateX = "0%";
          let scale = 1;
          let rotateY = 0;
          let zIndex = 10;

          if (isCenter) {
            translateX = "0%";
            scale = 1;
            rotateY = 0;
            zIndex = 30;
          } else if (isSide) {
            translateX = isMobile ? `${offset * 92}%` : `${offset * 68}%`;
            scale = isMobile ? 0.87 : 0.84;
            rotateY = isMobile ? offset * -6 : offset * -14;
            zIndex = 20;
          } else {
            translateX = isMobile ? `${offset * 115}%` : `${offset * 92}%`;
            scale = 0.72;
            rotateY = offset * -18;
            zIndex = 10;
          }

          const opacityClass = isCenter
            ? "opacity-100"
            : isSide
              ? "opacity-[0.42] hover:opacity-[0.72]"
              : "opacity-0";

          return (
            <div
              key={slide.id}
              data-coverflow-card={slide.id}
              data-coverflow-active={isCenter ? "true" : "false"}
              aria-hidden={!isCenter}
              onClick={
                offset === -1
                  ? handlePrev
                  : offset === 1
                    ? handleNext
                    : undefined
              }
              style={{
                transform: `translate3d(-50%, -50%, 0) translateX(${translateX}) scale(${scale}) rotateY(${rotateY}deg)`,
                zIndex,
              }}
              className={`absolute left-1/2 top-1/2 w-[82vw] max-w-[332px] sm:w-[520px] sm:max-w-none lg:w-[660px] h-[272px] sm:h-[372px] lg:h-[440px] rounded-2xl bg-[#0f0f11] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between p-3 sm:p-4 lg:p-5 border ${opacityClass} ${
                isCenter
                  ? "border-[#ff2626]/55 shadow-[0_0_38px_rgba(255,38,38,0.12)]"
                  : isSide
                    ? "border-white/[0.08] cursor-pointer hover:border-white/[0.2]"
                    : "border-white/[0.06] pointer-events-none"
              }`}
            >
              {/* Raw Un-edited Studio Screenshot Container */}
              <div className="relative flex-1 min-h-0 w-full rounded-xl bg-[#0f0f0f] overflow-hidden flex items-center justify-center">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  sizes="(max-width: 767px) 82vw, (max-width: 1023px) 520px, 660px"
                  quality={95}
                  draggable={false}
                  className="max-w-full max-h-full w-auto h-auto object-contain select-none pointer-events-none"
                />
              </div>

              {/* Clean 2-Word Muted Grey Mid-Bottom Label */}
              <p className="mt-2.5 sm:mt-3 text-center text-[11px] sm:text-xs font-medium tracking-[0.04em] text-[#87837d] leading-none">
                {slide.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bottom Controls: <  [Active Pill + Dots]  > */}
      <div className="mt-5 sm:mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous short-form proof"
          className="w-9 h-9 rounded-full border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/[0.22] text-[#b4afa8] hover:text-white flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Slide position">
          {dotIndices.map((dotIdx) => {
            const isActiveDot = dotIdx === activeIndex;
            return (
              <button
                key={dotIdx}
                type="button"
                role="tab"
                aria-selected={isActiveDot}
                aria-label={`View slide ${dotIdx + 1}`}
                onClick={() => setActiveIndex(dotIdx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActiveDot
                    ? "w-7 bg-[#ff2626]"
                    : "w-1.5 bg-white/25 hover:bg-white/45"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next short-form proof"
          className="w-9 h-9 rounded-full border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/[0.22] text-[#b4afa8] hover:text-white flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

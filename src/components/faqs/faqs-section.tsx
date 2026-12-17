"use client";

import { useState } from "react";
import Link from "next/link";
import { HelpCircle, Plus } from "lucide-react";
import { faqItems } from "@/data/faqs.data";

function renderAnswerWithCta(answer: string, ctaLabel?: string, ctaHref?: string) {
  if (!ctaLabel || !ctaHref || !answer.includes(ctaLabel)) {
    return answer;
  }
  const idx = answer.indexOf(ctaLabel);
  const before = answer.slice(0, idx);
  const after = answer.slice(idx + ctaLabel.length);

  return (
    <>
      {before}
      <Link
        href={ctaHref}
        className="font-semibold text-[#f7f4ef] hover:text-[#ff4d4d] underline decoration-[#ff2626]/60 underline-offset-4 transition-colors"
      >
        {ctaLabel}
      </Link>
      {after}
    </>
  );
}

export function FaqsSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className="pt-8 sm:pt-9 md:pt-10 pb-14 sm:pb-16 md:pb-20 relative bg-[#090909] border-t border-white/[0.06] overflow-hidden"
      id="faqs"
    >
      {/* Subtle Ambient Crimson Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[260px] bg-[#ff2626]/[0.03] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#ff2626] shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff4d4d]">
              FAQs
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-semibold text-[#f7f4ef] tracking-tight">
            Frequently Asked{" "}
            <span className="font-serif italic font-normal text-[#ff2626]">
              Questions.
            </span>
          </h2>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="space-y-3 sm:space-y-3.5">
          {faqItems.map((item, idx) => {
            const isOpen = openId === item.id;
            const numberLabel = String(idx + 1).padStart(2, "0");
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 shadow-[0_10px_28px_rgba(0,0,0,0.4)] overflow-hidden ${
                  isOpen
                    ? "border-[#ff2626]/45 bg-[#141418]"
                    : "border-white/[0.09] bg-[#121215] hover:border-white/[0.18]"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2626]/70 rounded-2xl"
                >
                  <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                    <span
                      className={`text-[11px] sm:text-xs font-mono font-semibold tracking-wider pt-0.5 sm:pt-0 shrink-0 transition-colors duration-200 ${
                        isOpen ? "text-[#ff4d4d]" : "text-[#6f6b67]"
                      }`}
                    >
                      {numberLabel}
                    </span>
                    <span className="text-sm sm:text-[15.5px] font-semibold text-[#f7f4ef] leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-[#ff2626]/15 border-[#ff2626]/45 text-[#ff4d4d] rotate-45"
                        : "bg-white/[0.03] border-white/[0.1] text-[#a5a19b]"
                    }`}
                    aria-hidden="true"
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-[52px] pr-5 sm:pl-[60px] sm:pr-6 pb-5 pt-0">
                      <p className="text-xs sm:text-sm text-[#aaa6a0] leading-relaxed border-t border-white/[0.06] pt-3.5">
                        {renderAnswerWithCta(item.answer, item.ctaLabel, item.ctaHref)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

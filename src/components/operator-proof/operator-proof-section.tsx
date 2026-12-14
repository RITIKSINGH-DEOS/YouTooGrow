import Image from "next/image";
import { ThumbsUp } from "lucide-react";
import { viewerComments } from "@/data/operator-proof.data";

function YouTubeMiniBadge() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#ff2626"
        d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
      />
      <path fill="#ffffff" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function OperatorProofSection() {
  return (
    <section
      className="pt-12 sm:pt-14 md:pt-16 pb-12 sm:pb-14 md:pb-16 relative bg-[#090909] border-t border-white/[0.06] overflow-hidden"
      id="track-record"
    >
      <div id="case-studies" className="sr-only" aria-hidden="true" />

      {/* Subtle Ambient Red Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[280px] bg-[#ff2626]/[0.03] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Compact Viewer Comments Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] mb-3">
            <YouTubeMiniBadge />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff4d4d]">
              Viewer Feedback
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#f7f4ef] tracking-tight">
            Audience Reactions on{" "}
            <span className="font-serif italic font-normal text-[#ff2626]">
              Videos We Produce.
            </span>
          </h2>
        </div>

        {/* Viewer Comment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {viewerComments.map((item) => (
            <div
              key={item.id}
              className="relative rounded-2xl border border-white/[0.09] hover:border-[#ff2626]/45 bg-[#121215] p-5 flex flex-col justify-between transition-all duration-300 shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:-translate-y-1 overflow-hidden"
            >
              {item.screenshotSrc ? (
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#0a0a0c]">
                  <Image
                    src={item.screenshotSrc}
                    alt={`YouTube viewer reaction by ${item.handle}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <>
                  <div>
                    {/* Author Header */}
                    <div className="flex items-center gap-3 mb-3.5">
                      <div
                        style={{ backgroundColor: item.avatarColor }}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-sm"
                      >
                        {item.initial}
                      </div>
                      <div className="flex flex-wrap items-baseline gap-x-2 min-w-0">
                        <span className="text-xs sm:text-[13px] font-bold text-[#f1f1f1] truncate">
                          {item.handle}
                        </span>
                        <span className="text-[11px] text-[#8a8680]">
                          {item.timestamp}
                        </span>
                      </div>
                    </div>

                    {/* Comment Body */}
                    <p className="text-xs sm:text-[13.5px] text-[#e0deda] leading-relaxed mb-4">
                      {item.comment}
                    </p>
                  </div>

                  {/* Footer Likes & Real Pill */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#a5a19b]">
                      <ThumbsUp className="w-3.5 h-3.5 text-[#8a8680]" />
                      <span>{item.likes}</span>
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full bg-[#2a0e10] border border-[#8c2226] text-[10.5px] font-semibold text-[#ff5f5f]">
                      {item.badgeText}
                    </span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

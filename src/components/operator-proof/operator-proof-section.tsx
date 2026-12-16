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

        {/* Compact, Crisp Viewer Comment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {viewerComments.map((item) => (
            <div
              key={item.id}
              data-viewer-comment-card={item.id}
              className="rounded-xl border border-white/[0.14] hover:border-white/[0.24] bg-[#121215] p-3.5 sm:p-4 flex flex-col justify-between transition-colors duration-200 overflow-hidden"
            >
              {item.screenshotSrc ? (
                <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden bg-[#0a0a0c]">
                  <Image
                    src={item.screenshotSrc}
                    alt={`YouTube viewer reaction by ${item.handle}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <>
                  <div>
                    {/* Monochrome Author Header */}
                    <div className="flex items-center gap-2.5 mb-2">
                      <div
                        data-comment-avatar
                        style={{ backgroundColor: item.avatarShade }}
                        className="w-6 h-6 rounded-full border border-white/[0.14] flex items-center justify-center text-[10px] font-medium text-[#b4b0a9] shrink-0"
                      >
                        {item.initial}
                      </div>
                      <div className="flex flex-wrap items-baseline gap-x-1.5 min-w-0">
                        <span
                          data-comment-handle
                          className="text-[11px] sm:text-[11.5px] font-medium text-[#b8b4ad] truncate"
                        >
                          {item.handle}
                        </span>
                        <span className="text-[10px] text-[#7a7670]">
                          {item.timestamp}
                        </span>
                      </div>
                    </div>

                    {/* Crisp Light-Grey Comment Text */}
                    <p
                      data-comment-body
                      className="text-[11.5px] sm:text-xs text-[#cac6bf] leading-relaxed"
                    >
                      {item.comment}
                    </p>
                  </div>

                  {/* Subtle Thumbs-Up Footer (No Badge) */}
                  <div className="mt-2.5 flex items-center gap-1.5 text-[10.5px] text-[#8e8a83]">
                    <ThumbsUp className="w-3 h-3 text-[#827e78]" />
                    <span>{item.likes}</span>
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

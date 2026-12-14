import Image from "next/image";
import { ShortFormProofItem } from "@/data/shorts-proof.data";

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

export function ShortFormProofCard({
  item,
  isFocused,
}: {
  item: ShortFormProofItem;
  isFocused: boolean;
}) {
  return (
    <div
      data-short-proof-card
      className={`relative aspect-[9/16] w-[245px] min-[390px]:w-[265px] sm:w-full shrink-0 sm:shrink snap-center sm:snap-align-none rounded-2xl overflow-hidden border transition-all duration-300 group/shortcard select-none ${
        isFocused
          ? "border-[#ff2626]/55 sm:border-white/[0.09] blur-none opacity-100 shadow-[0_12px_36px_rgba(255,38,38,0.18)] sm:shadow-[0_14px_38px_rgba(0,0,0,0.65)]"
          : "border-white/[0.09] blur-[1.5px] opacity-75 sm:blur-none sm:opacity-100 shadow-[0_14px_38px_rgba(0,0,0,0.65)]"
      } hover:border-[#ff2626]/70 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_-10px_rgba(255,38,38,0.26)]`}
    >
      {/* Subtle Top Crimson Glow Beam on Active/Hover */}
      <div
        className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff2626] to-transparent z-20 transition-opacity duration-300 ${
          isFocused ? "opacity-90 sm:opacity-0 sm:group-hover/shortcard:opacity-100" : "opacity-0 group-hover/shortcard:opacity-100"
        }`}
        aria-hidden="true"
      />

      <div className="relative h-full w-full flex flex-col justify-between p-3.5 sm:p-4 bg-gradient-to-b from-[#131316] via-[#0c0c0f] to-[#08080a] text-left">
        {/* Studio Ambient Accent */}
        <div
          className="absolute -top-12 left-1/2 -translate-x-1/2 w-40 h-24 bg-[#ff2626]/[0.07] rounded-full blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5">
            <ShortsLogoMark className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[10px] font-semibold text-[#aaa6a0] tracking-wide">
              {item.timeframe}
            </span>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#0d2c22] border border-[#167856] text-[10px] font-semibold text-[#00d08c]">
            {item.badgeText}
          </span>
        </div>

        {/* Bold Hero Metric */}
        <div className="relative z-10">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-white">
              {item.views}
            </span>
            <span className="text-xs font-semibold text-[#aaa6a0]">Views</span>
          </div>
          <span className="text-[10.5px] font-medium text-[#00d08c] block mt-0.5">
            {item.viewsDelta}
          </span>
        </div>

        {/* Real YouTube Studio Performance Curve Capture */}
        <div className="relative z-10 rounded-xl bg-[#3f3f3f] border border-white/[0.1] p-2 shadow-inner">
          <span className="block text-[9.5px] font-medium text-[#d4d4d8] mb-1 px-0.5">
            Real Studio Performance Curve
          </span>
          <div className="relative w-full aspect-[652/124] overflow-hidden rounded-md">
            <Image
              src={item.graphImageSrc}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 230px, 260px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Stayed vs Swiped Progress Bar */}
        <div className="relative z-10 rounded-xl bg-white/[0.03] border border-white/[0.06] p-2.5">
          <div className="flex items-center justify-between text-[10.5px] mb-1.5">
            <span className="text-[#aaa6a0]">Stayed vs Swiped</span>
            <span className="font-bold text-white">{item.stayedRate}</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#ff2626] via-[#a855f7] to-[#3ea6ff]"
              style={{ width: `${item.stayedPercent}%` }}
            />
          </div>
        </div>

        {/* Minimal 4-Row Footer */}
        <div className="relative z-10 rounded-xl bg-white/[0.025] border border-white/[0.06] p-2.5 space-y-1.5 text-[10.5px]">
          <div className="flex items-center justify-between">
            <span className="text-[#8a8680]">{item.trafficLabel}</span>
            <span className="font-semibold text-[#f7f4ef]">{item.trafficValue}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#8a8680]">Subscribers</span>
            <span className="font-semibold text-[#00d08c]">{item.subscribersGained}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#8a8680]">Watch time</span>
            <span className="font-semibold text-[#f7f4ef]">{item.watchTimeValue}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#8a8680]">Likes</span>
            <span className="font-semibold text-[#f7f4ef]">{item.likesValue}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

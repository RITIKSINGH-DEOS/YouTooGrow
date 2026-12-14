import Image from "next/image";
import { TrendingUp, ZoomIn } from "lucide-react";
import { ShortFormProofItem, ShortsChartVariant } from "@/data/shorts-proof.data";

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

const REALTIME_BAR_HEIGHTS = [24, 34, 28, 42, 36, 58, 72, 46, 84, 62, 50, 92, 76, 60, 88, 68];

function ShortsTelemetryChart({
  variant,
  gradientId,
}: {
  variant: ShortsChartVariant;
  gradientId: string;
}) {
  if (variant === "realtime-bars") {
    return (
      <div className="w-full h-[68px] sm:h-[74px] flex items-end justify-between gap-1 px-1 pt-2 border-b border-white/[0.06]">
        {REALTIME_BAR_HEIGHTS.map((height, idx) => (
          <div
            key={idx}
            style={{ height: `${height}%` }}
            className={`w-full rounded-t-[2px] ${
              idx === 11 || idx === 14
                ? "bg-[#ff2626] shadow-[0_0_8px_rgba(255,38,38,0.5)]"
                : idx > 9
                ? "bg-[#ff2626]/65"
                : "bg-white/20"
            }`}
          />
        ))}
      </div>
    );
  }

  if (variant === "retention-wave") {
    return (
      <svg viewBox="0 0 220 74" className="w-full h-[68px] sm:h-[74px]" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff2626" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#ff2626" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="24" x2="220" y2="24" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
        <line x1="0" y1="50" x2="220" y2="50" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
        <path
          d="M0 10 C 30 22, 65 26, 100 32 C 135 38, 175 40, 220 44 L 220 74 L 0 74 Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M0 10 C 30 22, 65 26, 100 32 C 135 38, 175 40, 220 44"
          fill="none"
          stroke="#ff4545"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "velocity-area") {
    return (
      <svg viewBox="0 0 220 74" className="w-full h-[68px] sm:h-[74px]" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="24" x2="220" y2="24" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
        <line x1="0" y1="50" x2="220" y2="50" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
        <path
          d="M0 64 C 45 60, 82 52, 118 36 C 150 22, 185 16, 220 10 L 220 74 L 0 74 Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M0 64 C 45 60, 82 52, 118 36 C 150 22, 185 16, 220 10"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="216" cy="11" r="3" fill="#38bdf8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 74" className="w-full h-[68px] sm:h-[74px]" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3ea6ff" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#3ea6ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="0" y1="24" x2="220" y2="24" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
      <line x1="0" y1="50" x2="220" y2="50" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
      <path
        d="M0 62 C 35 58, 70 46, 110 34 C 150 22, 185 16, 220 12 L 220 74 L 0 74 Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M0 62 C 35 58, 70 46, 110 34 C 150 22, 185 16, 220 12"
        fill="none"
        stroke="#3ea6ff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M0 54 C 45 55, 110 56, 220 57"
        fill="none"
        stroke="#ff2626"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

export function ShortFormProofContent({
  item,
  idPrefix,
}: {
  item: ShortFormProofItem;
  idPrefix: string;
}) {
  if (item.imageSrc) {
    return (
      <Image
        src={item.imageSrc}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 265px, 320px"
        className="object-cover"
      />
    );
  }

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-3.5 sm:p-4 bg-gradient-to-b from-[#131316] via-[#0c0c0f] to-[#08080a] text-left">
      {/* Studio Ambient Accent */}
      <div
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-40 h-24 bg-[#ff2626]/[0.07] rounded-full blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Row: Studio Badge & Uplift */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5">
          <ShortsLogoMark className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[10px] font-semibold text-[#aaa6a0] tracking-wide">
            {item.timeframe}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#00b67a]/10 border border-[#00b67a]/25 text-[10px] font-bold text-[#00b67a]">
          <TrendingUp className="w-2.5 h-2.5" />
          {item.trendBadge}
        </span>
      </div>

      {/* Primary Metric */}
      <div className="relative z-10 mt-1">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl sm:text-[27px] font-extrabold tracking-tight text-white">
            {item.views}
          </span>
          <span className="text-xs font-semibold text-[#aaa6a0]">Views</span>
        </div>
        <span className="text-[10.5px] font-medium text-[#00b67a] block mt-0.5">
          {item.viewsDelta}
        </span>
      </div>

      {/* Studio Telemetry Graph */}
      <div className="relative z-10 my-2">
        <ShortsTelemetryChart
          variant={item.chartVariant}
          gradientId={`${idPrefix}-${item.id}`}
        />
      </div>

      {/* Viewed vs Swiped Away Bar */}
      <div className="relative z-10 rounded-xl bg-white/[0.03] border border-white/[0.06] p-2.5">
        <div className="flex items-center justify-between text-[10.5px] mb-1.5">
          <span className="text-[#aaa6a0]">Viewed vs Swiped</span>
          <span className="font-bold text-white">{item.viewedRate}</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#ff2626] via-[#ff4d4d] to-[#3ea6ff]"
            style={{ width: `${item.viewedPercent}%` }}
          />
        </div>
      </div>

      {/* Bottom Studio Feed Breakdown */}
      <div className="relative z-10 rounded-xl bg-white/[0.025] border border-white/[0.06] p-2.5 space-y-1.5 text-[10.5px]">
        <div className="flex items-center justify-between">
          <span className="text-[#8a8680]">Shorts Feed</span>
          <span className="font-semibold text-[#f7f4ef]">{item.shortsFeedShare}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#8a8680]">Subscribers</span>
          <span className="font-semibold text-[#00b67a]">{item.subscribersGained}</span>
        </div>
        <div className="flex items-center justify-between pt-1 border-t border-white/[0.05]">
          <span className="text-[#8a8680]">{item.secondaryMetricLabel}</span>
          <span className="font-semibold text-[#f7f4ef]">{item.secondaryMetricValue}</span>
        </div>
      </div>
    </div>
  );
}

export function ShortFormProofCard({
  item,
  isFocused,
  onSelect,
}: {
  item: ShortFormProofItem;
  isFocused: boolean;
  onSelect: (item: ShortFormProofItem) => void;
}) {
  return (
    <button
      type="button"
      data-short-proof-card
      onClick={() => onSelect(item)}
      aria-label={`Inspect ${item.alt}`}
      className={`relative aspect-[9/16] w-[245px] min-[390px]:w-[265px] sm:w-full shrink-0 sm:shrink snap-center sm:snap-align-none rounded-2xl overflow-hidden border transition-all duration-300 group/shortcard cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2626]/70 ${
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

      <ShortFormProofContent item={item} idPrefix="grid" />

      {/* Subtle Hover Inspect Chip */}
      <span
        className="absolute bottom-2.5 right-2.5 z-20 w-6 h-6 rounded-full bg-black/75 border border-white/15 flex items-center justify-center text-white opacity-0 group-hover/shortcard:opacity-100 transition-opacity duration-200 pointer-events-none"
        aria-hidden="true"
      >
        <ZoomIn className="w-3 h-3" />
      </span>
    </button>
  );
}

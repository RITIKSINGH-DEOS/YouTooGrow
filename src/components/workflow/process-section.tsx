import {
  Youtube,
  Compass,
  MousePointerClick,
  Video,
  TrendingUp,
} from "lucide-react";

interface ProcessStep {
  step: string;
  stageBadge: string;
  title: string;
  description: string;
  deliverable: string;
  icon: React.ComponentType<{ className?: string }>;
}

const youtubeProcessSteps: ProcessStep[] = [
  {
    step: "01",
    stageBadge: "Stage 01",
    icon: Compass,
    title: "Market & Outlier Research",
    description:
      "We uncover high-demand topic opportunities, dissect competitor gaps, and engineer your 90-day long-form roadmap.",
    deliverable: "90-Day Content Roadmap",
  },
  {
    step: "02",
    stageBadge: "Stage 02",
    icon: MousePointerClick,
    title: "Title & Thumbnail Packaging",
    description:
      "Before scripting begins, we pair high-curiosity titles with click-tested thumbnail concepts engineered to win the click.",
    deliverable: "Click-Tested Titles & 3x Thumbnails",
  },
  {
    step: "03",
    stageBadge: "Stage 03",
    icon: Video,
    title: "Scripting & Recording",
    description:
      "We adapt custom scripting frameworks to your niche and audience psychology, then direct you through confident recording.",
    deliverable: "Custom Niche Scripts & Guided Shoot",
  },
  {
    step: "04",
    stageBadge: "Stage 04",
    icon: TrendingUp,
    title: "Publishing & Performance Review",
    description:
      "Following pacing-first 4K edits, we manage SEO publishing and review retention curves to sharpen every upcoming upload.",
    deliverable: "4K Edit, SEO Publish & Review",
  },
];

export function ProcessSection() {
  return (
    <section className="pt-6 pb-8 sm:pt-8 sm:pb-10 md:pt-10 md:pb-10 relative bg-[#080808]" id="services">
      <div id="workflow" className="sr-only" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#ff2626] block mb-2">
            The Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#f7f4ef] tracking-tight leading-tight">
            You record. <span className="font-serif italic font-normal text-[#ff2626]">We handle everything else.</span>
          </h2>
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#ff2626]/30 bg-[#ff2626]/10 text-[#f7f4ef] text-[11px] sm:text-xs font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(255,38,38,0.18)]">
            <Youtube className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ff2626] shrink-0" />
            <span>YouTube Growth Process</span>
          </div>
        </div>

        {/* 4 Identical-Size Cards */}
        <div className="relative">
          {/* Subtle Horizontal Pipeline Connector Line on Desktop */}
          <div
            className="hidden lg:block absolute top-[42px] inset-x-12 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div
            className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 transition-all duration-500 ease-out"
          >
            {youtubeProcessSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-white/[0.09] hover:border-[#ff2626]/60 bg-gradient-to-b from-[#141416] via-[#0e0e10] to-[#09090b] p-5 sm:p-6 transition-all duration-300 ease-out flex flex-col justify-between group overflow-hidden shadow-[0_12px_35px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)] hover:shadow-[0_22px_50px_-10px_rgba(255,38,38,0.28)] hover:-translate-y-2 min-h-0 sm:min-h-[370px] cursor-default"
                >
                  {/* Top Subtle Crimson Radiant Accent Beam on Hover */}
                  <div
                    className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#ff2626] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_12px_#ff2626]"
                    aria-hidden="true"
                  />

                  {/* Ambient Backlight Glow on Card Top on Hover */}
                  <div
                    className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-32 bg-[#ff2626]/0 group-hover:bg-[#ff2626]/12 rounded-full blur-2xl transition-all duration-500 pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    {/* Top Bar with Icon & Luxury Ghost Numeral */}
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#ff2626]/10 border border-[#ff2626]/25 flex items-center justify-center text-[#ff2626] group-hover:bg-[#ff2626] group-hover:text-white group-hover:shadow-[0_0_18px_rgba(255,38,38,0.5)] group-hover:scale-105 transition-all duration-300 shadow-sm shrink-0">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110" />
                      </div>
                      <span className="font-serif italic text-2xl sm:text-4xl font-normal text-white/[0.08] group-hover:text-[#ff2626]/35 group-hover:scale-105 transition-all duration-300 select-none">
                        {item.step}
                      </span>
                    </div>

                    {/* Stage Micro-Badge */}
                    <span className="inline-block px-2 py-0.5 rounded bg-[#ff2626]/[0.08] border border-[#ff2626]/20 text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#ff4d4d] mb-2">
                      {item.stageBadge}
                    </span>

                    {/* Step Title with Harmonized Min-Height on Desktop */}
                    <h3 className="text-sm sm:text-lg font-semibold text-[#f7f4ef] group-hover:text-white transition-colors mb-1.5 sm:mb-2.5 tracking-tight leading-snug min-h-0 sm:min-h-[48px] flex items-start">
                      {item.title}
                    </h3>

                    {/* Step Description with Harmonized Min-Height on Desktop */}
                    <p className="text-xs sm:text-sm text-[#aaa6a0] leading-relaxed min-h-0 sm:min-h-[72px]">
                      {item.description}
                    </p>
                  </div>

                  {/* Deliverable Footer Anchor */}
                  <div className="relative z-10 pt-2.5 sm:pt-3.5 border-t border-white/[0.06] flex items-center gap-2 text-[10.5px] sm:text-[11px] text-[#8f8b85] group-hover:text-[#cfcac0] transition-colors mt-3 sm:mt-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00b67a] shrink-0 shadow-[0_0_6px_#00b67a]" />
                    <span className="font-medium truncate">{item.deliverable}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

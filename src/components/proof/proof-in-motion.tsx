"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ShieldCheck, X, ZoomIn } from "lucide-react";
import { shortsProofItems, ShortFormProofItem } from "@/data/shorts-proof.data";
import {
  ShortFormProofCard,
  ShortFormProofContent,
  ShortsLogoMark,
} from "./short-form-proof-card";

interface ProofImage {
  id: string;
  src: string;
  alt: string;
}

type SelectedProof =
  | { kind: "long"; item: ProofImage }
  | { kind: "short"; item: ShortFormProofItem };

const longFormProofImages: ProofImage[] = [
  { id: "proof-1", src: "/images/proof/analytics-1.png", alt: "YouTube Studio 157K Views Analytics" },
  { id: "proof-2", src: "/images/proof/analytics-2.png", alt: "YouTube Studio 284K Views Client Acquisition Analytics" },
  { id: "proof-3", src: "/images/proof/analytics-3.png", alt: "YouTube Studio 89K Views Outlier Telemetry" },
  { id: "proof-4", src: "/images/proof/analytics-4.png", alt: "YouTube Studio 412K Views Compounding Growth" },
  { id: "proof-5", src: "/images/proof/analytics-5.png", alt: "YouTube Studio 64K Views Narrative Pacing" },
  { id: "proof-7", src: "/images/proof/analytics-7.png", alt: "YouTube Studio 138K Views Referral Flywheel" },
  { id: "proof-9", src: "/images/proof/analytics-9.png", alt: "YouTube Studio 521K Views Channel Scale" },
  { id: "proof-10", src: "/images/proof/analytics-10.png", alt: "YouTube Studio 73K Views Founder Audit" },
];

function YouTubePlayMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#ff2626"
        d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
      />
      <path fill="#ffffff" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function ProofTile({
  item,
  onSelect,
}: {
  item: ProofImage;
  onSelect: (img: ProofImage) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`Inspect ${item.alt}`}
      className="relative w-[230px] sm:w-[260px] md:w-[280px] aspect-[16/10] rounded-lg sm:rounded-xl overflow-hidden border border-white/[0.09] hover:border-[#ff2626]/70 shadow-[0_8px_24px_rgba(0,0,0,0.6)] hover:shadow-[0_12px_32px_rgba(255,38,38,0.22)] transition-all duration-300 shrink-0 bg-[#0e0e0e] group/tile text-left focus:outline-none"
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 230px, 280px"
        className="object-cover group-hover/tile:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-white/[0.05] opacity-0 group-hover/tile:opacity-100 transition-opacity duration-300 flex items-end justify-between p-2.5">
        <span className="text-[10px] font-medium text-white/90 truncate pr-2">{item.alt}</span>
        <span className="w-6 h-6 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white shrink-0">
          <ZoomIn className="w-3 h-3" />
        </span>
      </div>
    </button>
  );
}

export function ProofInMotion() {
  const [selectedProof, setSelectedProof] = useState<SelectedProof | null>(null);
  const [activeShortIndex, setActiveShortIndex] = useState(0);
  const shortsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedProof) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProof(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProof]);

  const handleShortsScroll = () => {
    if (!shortsScrollRef.current) return;
    const container = shortsScrollRef.current;
    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    const cards = container.querySelectorAll<HTMLElement>("[data-short-proof-card]");

    let closestIndex = 0;
    let minDistance = Infinity;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveShortIndex(closestIndex);
  };

  // Staggered order for each track so each lane has a unique starting view
  const row1 = [...longFormProofImages, ...longFormProofImages];
  const row2 = [
    ...longFormProofImages.slice(3),
    ...longFormProofImages.slice(0, 3),
    ...longFormProofImages.slice(3),
    ...longFormProofImages.slice(0, 3),
  ];
  const row3 = [
    ...longFormProofImages.slice(5),
    ...longFormProofImages.slice(0, 5),
    ...longFormProofImages.slice(5),
    ...longFormProofImages.slice(0, 5),
  ];

  return (
    <section className="pt-4 pb-12 sm:pt-6 sm:pb-14 md:pt-6 md:pb-16 relative overflow-hidden" id="proof">
      {/* Background Soft Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#ff2626]/[0.03] rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Master Section Header - 15M+ Views Focal Centerpiece */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-8 sm:mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] mb-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff2626] shadow-[0_0_6px_#ff2626]" />
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#cfcac0]">
            Proof in <span className="text-[#ff2626]">Motion</span>
          </span>
        </div>

        <h2 className="tracking-tight mb-2.5">
          <span className="block leading-[1.02]">
            <span className="font-display font-extrabold text-4xl sm:text-5xl md:text-[56px] tracking-[-0.03em] bg-gradient-to-b from-[#ff5c5c] via-[#ff2626] to-[#c90808] bg-clip-text text-transparent drop-shadow-[0_0_26px_rgba(255,38,38,0.35)]">
              15M
            </span>
            <span className="font-display font-bold text-2xl sm:text-3xl md:text-[38px] text-[#ff4040] align-top ml-0.5 drop-shadow-[0_0_18px_rgba(255,38,38,0.35)]">
              +
            </span>{" "}
            <span className="font-sans font-semibold text-3xl sm:text-4xl md:text-[46px] tracking-tight bg-gradient-to-b from-[#ffffff] via-[#f7f4ef] to-[#cbc5ba] bg-clip-text text-transparent ml-1">
              Views
            </span>
          </span>
          <span className="block text-sm sm:text-lg md:text-[21px] font-medium tracking-tight text-[#d2cec6] mt-1.5">
            generated across our{" "}
            <span className="font-serif italic font-normal text-[#ff2626] text-base sm:text-xl md:text-[23px]">
              channels
            </span>
          </span>
        </h2>

        <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-[10px] text-[#8a8680]">
          <ShieldCheck className="w-3 h-3 text-[#00b67a]" />
          <span>Hover to pause &bull; Click any dashboard to inspect</span>
        </div>
      </div>

      {/* ================================================================ */}
      {/* PART 1: LONG-FORM PROOF (16:10 Moving Studio Marquee)            */}
      {/* ================================================================ */}
      <div>
        <div className="flex items-center justify-center gap-2.5 px-4 mb-5 sm:mb-6">
          <YouTubePlayMark className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
          <h3 className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-[#f7f4ef]">
            Long-Form Proof
          </h3>
        </div>

        {/* Track 1: Moves Left */}
        <div className="relative w-full overflow-hidden mb-2.5 sm:mb-3 group select-none">
          <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

          <div className="flex gap-3 w-max animate-marquee-left-medium group-hover:[animation-play-state:paused]">
            {row1.map((item, idx) => (
              <ProofTile
                key={`r1-${item.id}-${idx}`}
                item={item}
                onSelect={(img) => setSelectedProof({ kind: "long", item: img })}
              />
            ))}
          </div>
        </div>

        {/* Track 2: Moves Right */}
        <div className="relative w-full overflow-hidden mb-2.5 sm:mb-3 group select-none">
          <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

          <div className="flex gap-3 w-max animate-marquee-right-medium group-hover:[animation-play-state:paused]">
            {row2.map((item, idx) => (
              <ProofTile
                key={`r2-${item.id}-${idx}`}
                item={item}
                onSelect={(img) => setSelectedProof({ kind: "long", item: img })}
              />
            ))}
          </div>
        </div>

        {/* Track 3: Moves Left */}
        <div className="relative w-full overflow-hidden group select-none">
          <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

          <div className="flex gap-3 w-max animate-marquee-left group-hover:[animation-play-state:paused]">
            {row3.map((item, idx) => (
              <ProofTile
                key={`r3-${item.id}-${idx}`}
                item={item}
                onSelect={(img) => setSelectedProof({ kind: "long", item: img })}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Section Divider */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 my-9 sm:my-12" aria-hidden="true">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
      </div>

      {/* ================================================================ */}
      {/* PART 2: SHORT-FORM PROOF (9:16 Vertical Shorts Telemetry Cards)  */}
      {/* ================================================================ */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-center gap-2.5 mb-6 sm:mb-7">
          <ShortsLogoMark className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
          <h3 className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-[#f7f4ef]">
            Short-Form Proof
          </h3>
        </div>

        <div
          ref={shortsScrollRef}
          onScroll={handleShortsScroll}
          className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory scroll-smooth pb-3 pt-1 px-6 -mx-6 sm:px-0 sm:mx-0"
        >
          {shortsProofItems.map((item, idx) => (
            <ShortFormProofCard
              key={item.id}
              item={item}
              isFocused={idx === activeShortIndex}
              onSelect={(shortItem) => setSelectedProof({ kind: "short", item: shortItem })}
            />
          ))}
        </div>
      </div>

      {/* Adaptive Inspection Lightbox Modal (16:10 Landscape or 9:16 Portrait) */}
      {selectedProof && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProof.item.alt}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedProof(null)}
        >
          <div
            className={`relative w-full rounded-2xl border border-white/15 bg-[#101012] p-3 sm:p-4 shadow-[0_25px_75px_rgba(0,0,0,0.95)] ${
              selectedProof.kind === "long" ? "max-w-3xl" : "max-w-[320px] sm:max-w-[350px]"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 px-1">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-4 h-4 text-[#00b67a] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#f7f4ef] truncate">
                  {selectedProof.item.alt}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProof(null)}
                aria-label="Close analytics preview"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-[#aaa6a0] hover:text-white transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedProof.kind === "long" ? (
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.08] bg-[#080808]">
                <Image
                  src={selectedProof.item.src}
                  alt={selectedProof.item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 768px"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="relative w-full aspect-[9/16] rounded-xl overflow-hidden border border-white/[0.08] bg-[#080808]">
                <ShortFormProofContent item={selectedProof.item} idPrefix="modal" />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

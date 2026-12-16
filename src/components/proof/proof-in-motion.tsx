"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ShieldCheck, X, ZoomIn } from "lucide-react";
import { shortsProofItems } from "@/data/shorts-proof.data";
import { ShortFormProofCard, ShortsLogoMark } from "./short-form-proof-card";

interface ProofImage {
  id: string;
  src: string;
  alt: string;
}

const longFormProofImages: ProofImage[] = [
  { id: "proof-1", src: "/images/proof/real-proof-01-140k-views.png", alt: "1.4L Views (+1.3L) · 13.4L Impressions · +992 Subs" },
  { id: "proof-2", src: "/images/proof/real-proof-08-reach-3l-ctr10.png", alt: "3.0L Impressions · 10.2% CTR · 50% Browse Features" },
  { id: "proof-3", src: "/images/proof/real-proof-11-retention-10min.png", alt: "3:40 Avg View Duration (10:35 Video) · 93.5% Likes" },
  { id: "proof-4", src: "/images/proof/real-proof-03-40k-browse.png", alt: "39.9K Views · 11.3% CTR · 76% Browse Features" },
  { id: "proof-5", src: "/images/proof/real-proof-15-rpm-cpm.png", alt: "₹82.90 RPM · ₹169.19 Advertiser CPM" },
  { id: "proof-6", src: "/images/proof/real-proof-02-18x-outlier.png", alt: "34.4K Views (18.2x Typical) · 11.7% CTR · 2.6L Impressions" },
  { id: "proof-7", src: "/images/proof/real-proof-12-retention-58pct.png", alt: "58% Average Retention · 95.5% Likes Ratio" },
  { id: "proof-8", src: "/images/proof/real-proof-09-reach-suggested.png", alt: "2.9L Impressions · 9.8% CTR · 50% Suggested Traffic" },
  { id: "proof-9", src: "/images/proof/real-proof-04-14pct-ctr.png", alt: "14.8% CTR (4.4x Typical) · 86% Browse Appeal" },
  { id: "proof-10", src: "/images/proof/real-proof-14-likes-100pct.png", alt: "100.0% Positive Likes (+2.1%) · 37% Retention" },
  { id: "proof-11", src: "/images/proof/real-proof-05-22k-new-viewers.png", alt: "21.9K Views · 11.6% CTR · 90.6% New Viewers" },
  { id: "proof-12", src: "/images/proof/real-proof-07-reach-13l-impr.png", alt: "13.4L Impressions · 9.9% CTR · 74% Search Discovery" },
  { id: "proof-13", src: "/images/proof/real-proof-13-retention-hold.png", alt: "58% Steady Retention Curve · 94.4% Likes" },
  { id: "proof-14", src: "/images/proof/real-proof-06-4x-browse-scale.png", alt: "13.2K Views (4x Typical) · 9.0% CTR · 73% Browse" },
  { id: "proof-15", src: "/images/proof/real-proof-10-reach-11pct-ctr.png", alt: "2.6L Impressions · 11.7% CTR · 87% Search Intent" },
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
      className="relative w-[240px] sm:w-[270px] md:w-[290px] aspect-[3/2] rounded-lg sm:rounded-xl overflow-hidden border border-white/[0.09] hover:border-[#ff2626]/70 shadow-[0_8px_24px_rgba(0,0,0,0.6)] hover:shadow-[0_12px_32px_rgba(255,38,38,0.22)] transition-all duration-300 shrink-0 bg-[#0f0f0f] group/tile text-left focus:outline-none"
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 240px, 290px"
        className="object-contain group-hover/tile:scale-[1.03] transition-transform duration-500"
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
  const [selectedImage, setSelectedImage] = useState<ProofImage | null>(null);
  const [activeShortIndex, setActiveShortIndex] = useState(0);
  const shortsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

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

  // Offset and counter-order tracks so adjacent rows never mirror each other mid-scroll
  const trackOrder = (offset: number, reverse = false) => {
    const rotated = [
      ...longFormProofImages.slice(offset),
      ...longFormProofImages.slice(0, offset),
    ];
    const seq = reverse ? [...rotated].reverse() : rotated;
    return [...seq, ...seq];
  };

  const marqueeTracks = [
    { id: "r1", items: trackOrder(0), motionClass: "animate-marquee-left-medium", duration: "76s" },
    { id: "r2", items: trackOrder(5, true), motionClass: "animate-marquee-right-medium", duration: "84s" },
    { id: "r3", items: trackOrder(10), motionClass: "animate-marquee-left", duration: "70s" },
  ];

  return (
    <section className="pt-4 pb-12 sm:pt-6 sm:pb-14 md:pt-6 md:pb-16 relative overflow-hidden" id="proof">
      {/* Background Soft Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#ff2626]/[0.03] rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Master Section Header - Millions of Views Focal Centerpiece */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-6 sm:mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] mb-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff2626] shadow-[0_0_6px_#ff2626]" />
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#cfcac0]">
            Proof in <span className="text-[#ff2626]">Motion</span>
          </span>
        </div>

        <h2 className="tracking-tight">
          <span className="block leading-[1.08] text-3xl sm:text-4xl md:text-5xl font-extrabold">
            <span className="bg-gradient-to-b from-[#ff5c5c] via-[#ff2626] to-[#c90808] bg-clip-text text-transparent drop-shadow-[0_0_26px_rgba(255,38,38,0.35)]">
              Millions of
            </span>{" "}
            <span className="font-serif italic font-normal pr-1 bg-gradient-to-b from-[#ffffff] via-[#f7f4ef] to-[#cbc5ba] bg-clip-text text-transparent">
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
      </div>

      {/* ================================================================ */}
      {/* PART 1: LONG-FORM PROOF (16:10 Moving Studio Marquee)            */}
      {/* ================================================================ */}
      <div>
        <div className="text-center px-4 mb-5 sm:mb-6">
          <div className="flex items-center justify-center gap-2.5">
            <YouTubePlayMark className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            <h3 className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-[#f7f4ef]">
              Long-Form Proof
            </h3>
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-[10px] text-[#8a8680]">
            <ShieldCheck className="w-3 h-3 text-[#00b67a]" />
            <span>Hover to pause &bull; Click any dashboard to inspect</span>
          </div>
        </div>

        {marqueeTracks.map((track, trackIdx) => (
          <div
            key={track.id}
            className={`relative w-full overflow-hidden group select-none ${
              trackIdx < marqueeTracks.length - 1 ? "mb-2.5 sm:mb-3" : ""
            }`}
          >
            <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

            <div
              className={`flex gap-3 w-max ${track.motionClass} group-hover:[animation-play-state:paused]`}
              style={{ animationDuration: track.duration }}
            >
              {track.items.map((item, idx) => (
                <ProofTile
                  key={`${track.id}-${item.id}-${idx}`}
                  item={item}
                  onSelect={setSelectedImage}
                />
              ))}
            </div>
          </div>
        ))}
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
            />
          ))}
        </div>
      </div>

      {/* Long-Form Analytics Lightbox Modal (portaled outside transformed ancestors so fixed inset-0 centers to viewport) */}
      {selectedImage &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.alt}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative w-full max-w-3xl rounded-2xl border border-white/15 bg-[#101012] p-3 sm:p-4 shadow-[0_25px_75px_rgba(0,0,0,0.95)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-3 px-1">
                <div className="flex items-center gap-2 min-w-0">
                  <ShieldCheck className="w-4 h-4 text-[#00b67a] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#f7f4ef] truncate">
                    {selectedImage.alt}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close analytics preview"
                  className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-[#aaa6a0] hover:text-white transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative w-full aspect-[3/2] rounded-xl overflow-hidden border border-white/[0.08] bg-[#0f0f0f]">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 768px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

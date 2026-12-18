"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

export function HeroVideoPlayer() {
  const [hasStarted, setHasStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleStart = () => {
    setHasStarted(true);
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {});
    });
  };

  return (
    <div className="hero-video-frame relative w-full mx-auto rounded-xl sm:rounded-2xl p-[1px] bg-gradient-to-b from-white/20 via-white/[0.08] to-white/[0.03] shadow-[0_24px_65px_rgba(0,0,0,0.9),0_0_45px_rgba(255,38,38,0.08)] group mb-3 sm:mb-4">
      <div className="relative aspect-video w-full rounded-[11px] sm:rounded-[15px] overflow-hidden bg-[#101010]">
        {hasStarted ? (
          <video
            ref={videoRef}
            src="/videos/youtoogrow-intro.mp4"
            poster="/images/introduction/founder-studio.jpg"
            controls
            controlsList="nodownload"
            onContextMenu={(e) => e.preventDefault()}
            autoPlay
            playsInline
            preload="auto"
            aria-label="YouTooGrow Showcase Video"
            className="w-full h-full object-contain bg-[#080808]"
          />
        ) : (
          <button
            type="button"
            onClick={handleStart}
            aria-label="Play YouTooGrow intro video"
            className="relative w-full h-full block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2626]"
          >
            <Image
              src="/images/introduction/founder-studio.jpg"
              alt="YouTooGrow Founder"
              fill
              priority
              unoptimized
              sizes="(max-width: 768px) 100vw, 660px"
              className="object-cover object-center scale-[1.07] -translate-x-[2.9%] group-hover:scale-[1.1] transition-transform duration-700"
            />

            {/* Subtle Bottom Edge Blending Vignette */}
            <div
              className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/25 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Clean Centered Play Button */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/55 backdrop-blur-md border border-white/25 group-hover:border-[#ff2626] group-hover:bg-[#ff2626] text-white shadow-[0_8px_32px_rgba(0,0,0,0.65),0_0_24px_rgba(255,38,38,0.28)] flex items-center justify-center transition-all duration-300 group-hover:scale-110"
            >
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

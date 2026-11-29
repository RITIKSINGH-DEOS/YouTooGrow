export interface FeaturedShort {
  id: string;
  slotNumber: string;
  title: string;
  hookText: string;
  platform: "YouTube";
  views: string;
  retention: string;
  category: string;
  tags: string[];
  // Paste your YouTube Shorts URL or ID here when ready:
  videoUrl?: string;
  thumbnailUrl?: string;
}

export const featuredShorts: FeaturedShort[] = [
  {
    id: "short-1",
    slotNumber: "01",
    title: "The 3-Second Hook That Generated $45K Pipeline",
    hookText: "Contrarian SaaS breakdown with kinetic typography and audio pattern interrupts.",
    platform: "YouTube",
    views: "1.4M Views",
    retention: "88.4% Retention",
    category: "B2B SaaS / Founder",
    tags: ["5s Hook", "Kinetic Subtitles", "Audio Interrupts"],
    videoUrl: "", // Paste YouTube Short URL or ID here
    thumbnailUrl: "", // Optional preview thumbnail image
  },
  {
    id: "short-2",
    slotNumber: "02",
    title: "Revitalizing a Dead Channel with Visual Outliers",
    hookText: "Complete hook re-architecture that pulled 12x the creator's baseline channel average.",
    platform: "YouTube",
    views: "890K Views",
    retention: "84.2% Retention",
    category: "Creator Personal Brand",
    tags: ["Visual Outliers", "Retention Script", "CTR Framing"],
    videoUrl: "", // Paste YouTube Short URL or ID here
    thumbnailUrl: "", // Optional preview thumbnail image
  },
];

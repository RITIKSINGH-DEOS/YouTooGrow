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
  {
    id: "short-3",
    slotNumber: "03",
    title: "How One Retention Edit Hit 2.1M Shorts Views",
    hookText: "Rapid pattern-interrupt cutaways engineered for the YouTube Shorts feed algorithm.",
    platform: "YouTube",
    views: "2.1M Views",
    retention: "91.2% Retention",
    category: "YouTube Growth Lab",
    tags: ["Shorts Feed", "Rapid Pacing", "Visual Hooks"],
    videoUrl: "", // Paste YouTube Short URL or ID here
    thumbnailUrl: "", // Optional preview thumbnail image
  },
  {
    id: "short-4",
    slotNumber: "04",
    title: "High-Ticket Conversion Loop for Consultants",
    hookText: "Educational breakdown converting cold Shorts viewers directly into booked discovery calls.",
    platform: "YouTube",
    views: "670K Views",
    retention: "86.5% Retention",
    category: "Consulting & Advisory",
    tags: ["Lead Generation", "Channel Funnel", "Authority Hook"],
    videoUrl: "", // Paste YouTube Short URL or ID here
    thumbnailUrl: "", // Optional preview thumbnail image
  },
  {
    id: "short-5",
    slotNumber: "05",
    title: "Turning Long-Form Clips Into 1.1M+ Viral Shorts",
    hookText: "Precision punch-ins, sound design cues, and loop endings that maximize replay rate.",
    platform: "YouTube",
    views: "1.1M Views",
    retention: "89.7% Retention",
    category: "Coaching & Info Business",
    tags: ["Loop Ending", "Sound Design", "Dynamic Framing"],
    videoUrl: "", // Paste YouTube Short URL or ID here
    thumbnailUrl: "", // Optional preview thumbnail image
  },
];

export type ShortProofCategory = "VIRAL" | "CHANNEL" | "HOOK" | "DISCOVERY";

export interface ShortProofPill {
  label: string;
  value: string;
  highlight?: "green" | "white";
}

export interface ShortFormShowcaseItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: ShortProofCategory;
  pills: ShortProofPill[];
}

export const shortFormShowcaseItems: ShortFormShowcaseItem[] = [
  {
    id: "sf-1",
    src: "/images/proof/real-short-01-115l-510x.png",
    title: "11.5L Views · 510× Typical",
    subtitle: "+1.1K Subs · 87.3% Stayed · 49.5K Likes",
    category: "VIRAL",
    pills: [
      { label: "Views", value: "11.5L (+11.5L)", highlight: "green" },
      { label: "Stayed", value: "87.3%" },
      { label: "Subscribers", value: "+1.1K" },
      { label: "Likes", value: "49.5K" },
    ],
  },
  {
    id: "sf-2",
    src: "/images/proof/real-short-14-81l-lifetime.png",
    title: "81.4L Lifetime Channel Shorts · +5.9K Subs",
    subtitle: "48.8L Engaged Views · 1.7L Likes",
    category: "CHANNEL",
    pills: [
      { label: "Shorts Views", value: "81.4L", highlight: "green" },
      { label: "Engaged", value: "48.8L" },
      { label: "Subscribers", value: "+5.9K" },
      { label: "Likes", value: "1.7L" },
    ],
  },
  {
    id: "sf-3",
    src: "/images/proof/real-short-08-94pct-stayed.png",
    title: "94.5% Stayed to Watch · 5.5% Swiped",
    subtitle: "3.9K Likes · 0:48 Retention Curve",
    category: "HOOK",
    pills: [
      { label: "Stayed to watch", value: "94.5%", highlight: "green" },
      { label: "Swiped away", value: "5.5%" },
      { label: "Likes", value: "3.9K" },
    ],
  },
  {
    id: "sf-4",
    src: "/images/proof/real-short-02-870k-53x.png",
    title: "8.7L Views · 53.1× Typical · 12.1K Likes",
    subtitle: "+417 Subs · 76.3% Stayed · 4,552 48h",
    category: "VIRAL",
    pills: [
      { label: "Views", value: "8.7L (+8.4L)", highlight: "green" },
      { label: "Stayed", value: "76.3%" },
      { label: "Subscribers", value: "+417" },
      { label: "Likes", value: "12.1K" },
    ],
  },
  {
    id: "sf-5",
    src: "/images/proof/real-short-03-113l-34x.png",
    title: "11.3L Views · 34× Typical · +717 Subs",
    subtitle: "2.3K Watch Hrs · 62.2% Stayed · 10.9K Likes",
    category: "VIRAL",
    pills: [
      { label: "Views", value: "11.3L (+10.9L)", highlight: "green" },
      { label: "Subscribers", value: "+717" },
      { label: "Watch time", value: "2.3K hrs" },
      { label: "Likes", value: "10.9K" },
    ],
  },
  {
    id: "sf-6",
    src: "/images/proof/real-short-09-91pct-stayed.png",
    title: "91.7% Stayed to Watch · 8.3% Swiped",
    subtitle: "2.7K Likes · 165% Replay Retention",
    category: "HOOK",
    pills: [
      { label: "Stayed to watch", value: "91.7%", highlight: "green" },
      { label: "Swiped away", value: "8.3%" },
      { label: "Likes", value: "2.7K" },
    ],
  },
  {
    id: "sf-7",
    src: "/images/proof/real-short-15-50l-2025.png",
    title: "50.7L Shorts Views (2025) · +3.9K Subs",
    subtitle: "32.5L Engaged Views · 1.3L Likes",
    category: "CHANNEL",
    pills: [
      { label: "2025 Views", value: "50.7L", highlight: "green" },
      { label: "Engaged", value: "32.5L" },
      { label: "Subscribers", value: "+3.9K" },
      { label: "Likes", value: "1.3L" },
    ],
  },
  {
    id: "sf-8",
    src: "/images/proof/real-short-04-420k-12x.png",
    title: "4.2L Views · 12.4× Typical · 74% Search",
    subtitle: "+213 Subs · 65.6% Stayed · 5.1K Likes",
    category: "VIRAL",
    pills: [
      { label: "Views", value: "4.2L (+3.6L)", highlight: "green" },
      { label: "Stayed", value: "65.6%" },
      { label: "Subscribers", value: "+213" },
      { label: "Likes", value: "5.1K" },
    ],
  },
  {
    id: "sf-9",
    src: "/images/proof/real-short-10-87pct-49k.png",
    title: "87.3% Stayed to Watch · 49.5K Likes",
    subtitle: "12.7% Swiped · 0:53 High Retention",
    category: "HOOK",
    pills: [
      { label: "Stayed to watch", value: "87.3%", highlight: "green" },
      { label: "Swiped away", value: "12.7%" },
      { label: "Likes", value: "49.5K" },
    ],
  },
  {
    id: "sf-10",
    src: "/images/proof/real-short-05-270k-2012rt.png",
    title: "2.7L Views · 2,012 Realtime 48h",
    subtitle: "+2.4L vs Typical · 809.2 Watch Hrs · +175 Subs",
    category: "VIRAL",
    pills: [
      { label: "Views", value: "2.7L (+2.4L)", highlight: "green" },
      { label: "48h Realtime", value: "2,012" },
      { label: "Subscribers", value: "+175" },
    ],
  },
  {
    id: "sf-11",
    src: "/images/proof/real-short-11-82pct-stayed.png",
    title: "82.7% Stayed to Watch · 5.2K Likes",
    subtitle: "17.3% Swiped · 165% Loop Retention",
    category: "HOOK",
    pills: [
      { label: "Stayed to watch", value: "82.7%", highlight: "green" },
      { label: "Swiped away", value: "17.3%" },
      { label: "Likes", value: "5.2K" },
    ],
  },
  {
    id: "sf-12",
    src: "/images/proof/real-short-06-220k-613subs.png",
    title: "2.2L Views · +613 Subs · 86% Browse",
    subtitle: "182.9K Engaged · 1.7K Watch Hrs",
    category: "VIRAL",
    pills: [
      { label: "Views", value: "2.2L (+2.1L)", highlight: "green" },
      { label: "Subscribers", value: "+613" },
      { label: "Browse", value: "86%" },
    ],
  },
  {
    id: "sf-13",
    src: "/images/proof/real-short-16-30l-2026.png",
    title: "30.4L Shorts Views (2026) · +2K Subs",
    subtitle: "16.0L Engaged Views · 36.8K Likes",
    category: "CHANNEL",
    pills: [
      { label: "2026 Views", value: "30.4L", highlight: "green" },
      { label: "Engaged", value: "16.0L" },
      { label: "Subscribers", value: "+2K" },
      { label: "Likes", value: "36.8K" },
    ],
  },
  {
    id: "sf-14",
    src: "/images/proof/real-short-12-81pct-stayed.png",
    title: "81.9% Stayed to Watch · 2.7K Likes",
    subtitle: "18.1% Swiped · Steady Replay Retention",
    category: "HOOK",
    pills: [
      { label: "Stayed to watch", value: "81.9%", highlight: "green" },
      { label: "Swiped away", value: "18.1%" },
      { label: "Likes", value: "2.7K" },
    ],
  },
  {
    id: "sf-15",
    src: "/images/proof/real-short-07-210k-search.png",
    title: "2.1L Views · 75% Evergreen Search",
    subtitle: "+1.5L vs Typical · 912 Watch Hrs · +144 Subs",
    category: "VIRAL",
    pills: [
      { label: "Views", value: "2.1L (+1.5L)", highlight: "green" },
      { label: "Search", value: "75%" },
      { label: "Subscribers", value: "+144" },
    ],
  },
  {
    id: "sf-16",
    src: "/images/proof/real-short-17-browse-discovery.png",
    title: "86% & 85% Browse Features Discovery",
    subtitle: "4 Verified Home Feed & Shorts Traffic Cards",
    category: "DISCOVERY",
    pills: [
      { label: "Top Browse", value: "86%", highlight: "green" },
      { label: "Card 2", value: "85% Browse" },
      { label: "Mixed Feed", value: "52% Browse" },
    ],
  },
  {
    id: "sf-17",
    src: "/images/proof/real-short-13-76pct-12k.png",
    title: "76.3% Stayed to Watch · 12.1K Likes",
    subtitle: "23.7% Swiped · 165% Retention Curve",
    category: "HOOK",
    pills: [
      { label: "Stayed to watch", value: "76.3%", highlight: "green" },
      { label: "Swiped away", value: "23.7%" },
      { label: "Likes", value: "12.1K" },
    ],
  },
  {
    id: "sf-18",
    src: "/images/proof/real-short-18-search-discovery.png",
    title: "75% & 74% Evergreen Search Traffic",
    subtitle: "4 Verified YouTube Search Discovery Cards",
    category: "DISCOVERY",
    pills: [
      { label: "Top Search", value: "75%", highlight: "green" },
      { label: "Card 2", value: "74% Search" },
      { label: "Intent Mix", value: "50% Search" },
    ],
  },
];

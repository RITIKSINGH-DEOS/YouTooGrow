export type ShortsChartVariant =
  | "dual-curve"
  | "realtime-bars"
  | "retention-wave"
  | "velocity-area";

export interface ShortFormProofItem {
  id: string;
  alt: string;
  views: string;
  viewsDelta: string;
  trendBadge: string;
  viewedRate: string;
  viewedPercent: number;
  shortsFeedShare: string;
  subscribersGained: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  timeframe: string;
  chartVariant: ShortsChartVariant;
  // Optional: drop a real 9:16 YouTube Studio Shorts PNG path in /public/images/proof/ when ready
  imageSrc?: string;
}

export const shortsProofItems: ShortFormProofItem[] = [
  {
    id: "sf-proof-1",
    alt: "YouTube Shorts Studio 2.4M Views Telemetry",
    views: "2.4M",
    viewsDelta: "+184K more than typical",
    trendBadge: "+420%",
    viewedRate: "86.4%",
    viewedPercent: 86.4,
    shortsFeedShare: "92.1%",
    subscribersGained: "+18.2K",
    secondaryMetricLabel: "Watch time",
    secondaryMetricValue: "14.8K hrs",
    timeframe: "Last 28 days",
    chartVariant: "dual-curve",
  },
  {
    id: "sf-proof-2",
    alt: "YouTube Shorts Studio 1.8M Views Realtime Sprint",
    views: "1.8M",
    viewsDelta: "+290K more than typical",
    trendBadge: "+340%",
    viewedRate: "89.1%",
    viewedPercent: 89.1,
    shortsFeedShare: "94.3%",
    subscribersGained: "+12.4K",
    secondaryMetricLabel: "Avg. view duration",
    secondaryMetricValue: "104%",
    timeframe: "Realtime • 48h",
    chartVariant: "realtime-bars",
  },
  {
    id: "sf-proof-3",
    alt: "YouTube Shorts Studio 940K Views Retention Curve",
    views: "940K",
    viewsDelta: "+112K more than typical",
    trendBadge: "+265%",
    viewedRate: "83.7%",
    viewedPercent: 83.7,
    shortsFeedShare: "89.8%",
    subscribersGained: "+6.1K",
    secondaryMetricLabel: "Likes & shares",
    secondaryMetricValue: "54.2K",
    timeframe: "Last 28 days",
    chartVariant: "retention-wave",
  },
  {
    id: "sf-proof-4",
    alt: "YouTube Shorts Studio 3.1M Views Velocity Breakout",
    views: "3.1M",
    viewsDelta: "+410K more than typical",
    trendBadge: "+510%",
    viewedRate: "91.2%",
    viewedPercent: 91.2,
    shortsFeedShare: "95.6%",
    subscribersGained: "+24.8K",
    secondaryMetricLabel: "Realtime • 48h",
    secondaryMetricValue: "124.5K",
    timeframe: "Last 28 days",
    chartVariant: "velocity-area",
  },
];

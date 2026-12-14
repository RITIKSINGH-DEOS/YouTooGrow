export interface ShortFormProofItem {
  id: string;
  alt: string;
  views: string;
  viewsDelta: string;
  badgeText: string;
  stayedRate: string;
  stayedPercent: number;
  trafficLabel: string;
  trafficValue: string;
  subscribersGained: string;
  watchTimeValue: string;
  likesValue: string;
  timeframe: string;
  graphImageSrc: string;
}

export const shortsProofItems: ShortFormProofItem[] = [
  {
    id: "sf-proof-1",
    alt: "YouTube Studio Short 11.3L Views Performance Curve",
    views: "11.3L",
    viewsDelta: "+10.9L more than typical",
    badgeText: "Studio Proof",
    stayedRate: "62.2%",
    stayedPercent: 62.2,
    trafficLabel: "YouTube Search",
    trafficValue: "58%",
    subscribersGained: "+717",
    watchTimeValue: "2.3K hrs",
    likesValue: "10.9K",
    timeframe: "Since published",
    graphImageSrc: "/images/proof/shorts-curve-1.png",
  },
  {
    id: "sf-proof-2",
    alt: "YouTube Studio Short 24.8L Views Performance Curve",
    views: "24.8L",
    viewsDelta: "+23.1L more than typical",
    badgeText: "Studio Proof",
    stayedRate: "78.4%",
    stayedPercent: 78.4,
    trafficLabel: "Shorts Feed",
    trafficValue: "74%",
    subscribersGained: "+2,840",
    watchTimeValue: "9.4K hrs",
    likesValue: "48.2K",
    timeframe: "Since published",
    graphImageSrc: "/images/proof/shorts-curve-2.png",
  },
  {
    id: "sf-proof-3",
    alt: "YouTube Studio Short 8.6L Views Performance Curve",
    views: "8.6L",
    viewsDelta: "+7.9L more than typical",
    badgeText: "Studio Proof",
    stayedRate: "74.6%",
    stayedPercent: 74.6,
    trafficLabel: "Shorts Feed",
    trafficValue: "68%",
    subscribersGained: "+1,420",
    watchTimeValue: "4.1K hrs",
    likesValue: "21.5K",
    timeframe: "Since published",
    graphImageSrc: "/images/proof/shorts-curve-3.png",
  },
  {
    id: "sf-proof-4",
    alt: "YouTube Studio Short 31.4L Views Performance Curve",
    views: "31.4L",
    viewsDelta: "+29.8L more than typical",
    badgeText: "Studio Proof",
    stayedRate: "82.1%",
    stayedPercent: 82.1,
    trafficLabel: "Shorts Feed",
    trafficValue: "79%",
    subscribersGained: "+4,190",
    watchTimeValue: "14.2K hrs",
    likesValue: "67.9K",
    timeframe: "Since published",
    graphImageSrc: "/images/proof/shorts-curve-4.png",
  },
];

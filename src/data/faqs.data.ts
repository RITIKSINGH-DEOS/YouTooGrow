export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: "How does YouTooGrow's done-for-you YouTube growth system work?",
    answer:
      "We manage the entire YouTube production and growth pipeline end-to-end — outlier topic research, retention scripting, 4K pacing-first editing, click-tested thumbnails, SEO optimization, and channel analytics. Your only job is recording from clear, guided talking points.",
  },
  {
    id: "faq-2",
    question: "How much of my time is required each month?",
    answer:
      "Typically around 2 hours per month for recording. Everything else — researching winning angles, scripting hooks, editing, thumbnail packaging, scheduling uploads, and weekly telemetry reviews — is handled by our in-house team.",
  },
  {
    id: "faq-3",
    question: "Do you handle both Long-Form videos and YouTube Shorts?",
    answer:
      "Yes. We build growth engines combining high-retention Long-Form authority videos and viral-engineered YouTube Shorts so fast Shorts discovery feeds consistent traffic into high-trust Long-Form views.",
  },
  {
    id: "faq-4",
    question: "Who is this best suited for — new channels or existing creators?",
    answer:
      "Our system is built for creators, founders, and subject-matter experts who want predictable organic reach and are committed to turning YouTube into a long-term distribution and brand asset.",
  },
  {
    id: "faq-5",
    question: "How long does it take to see measurable channel traction?",
    answer:
      "Early click-through rate and retention improvements typically show within the first few uploads as packaging and pacing dial in. Compounding browse and search momentum builds across a focused 60 to 90-day cycle.",
  },
  {
    id: "faq-6",
    question: "What happens on the initial strategy call?",
    answer:
      "We review your niche, current content bottlenecks, and growth goals, share outlier opportunities we spotted for your channel, and walk through how our production workflow would plug into your schedule.",
  },
];

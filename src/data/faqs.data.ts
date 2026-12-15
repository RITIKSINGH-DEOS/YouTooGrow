export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: "Who can benefit from your YouTube growth services?",
    answer:
      "Online and local businesses, entrepreneurs, creators, and influencers looking to grow their brand, audience, or revenue through YouTube.",
  },
  {
    id: "faq-2",
    question: "Do I need an existing YouTube channel to get started?",
    answer:
      "No. We help both new and existing YouTube channels grow with customized strategies.",
  },
  {
    id: "faq-3",
    question: "What will I need to do as a client?",
    answer:
      "You simply record the videos using our guidance. We handle everything from research and scripting to editing, publishing, and growth optimization.",
  },
  {
    id: "faq-4",
    question: "How long does it take to see results?",
    answer:
      "YouTube growth is a long-term process, but our proven strategies and frameworks are designed to accelerate your growth and achieve results faster.",
  },
  {
    id: "faq-5",
    question: "How much do your services cost?",
    answer:
      "Our pricing depends on your goals and requirements. Book a Call with us to discuss a customized growth plan and pricing.",
    ctaLabel: "Book a Call",
    ctaHref: "#strategy-call",
  },
];

export type ServiceType = "business_growth" | "creator_growth" | "channel_audit";

export type QuestionKind = "single" | "multi" | "text" | "email" | "whatsapp" | "url";

export interface QuizOption {
  id: string; // "A".."H"
  label: string;
  sublabel?: string;
  serviceValue?: ServiceType;
}

export interface QuizQuestionDef {
  id: number;
  field: string;
  question: string;
  hint?: string;
  kind: QuestionKind;
  required: boolean;
  placeholder?: string;
  ctaLabel?: "NEXT" | "CONTINUE" | "SUBMIT";
  options?: QuizOption[];
}

export interface CountryDialOption {
  code: string;
  dial: string;
  label: string;
}

export const SERVICE_SELECTION_OPTIONS: QuizOption[] = [
  {
    id: "A",
    serviceValue: "business_growth",
    label: "Business Growth",
    sublabel: "For online and local businesses looking to increase brand reach, leads and sales.",
  },
  {
    id: "B",
    serviceValue: "creator_growth",
    label: "Creator / Influencer Growth",
    sublabel: "For creators looking to grow their channel, views, subscribers and monetization.",
  },
  {
    id: "C",
    serviceValue: "channel_audit",
    label: "Channel Audit Only",
    sublabel: "One-time paid channel review to identify problems and recommend solutions.",
  },
];

export const BUSINESS_QUESTIONS: QuizQuestionDef[] = [
  {
    id: 1,
    field: "business_type",
    question: "What type of business do you run?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Online Business" },
      { id: "B", label: "Local / Offline Business" },
      { id: "C", label: "Both Online & Offline" },
    ],
  },
  {
    id: 2,
    field: "business_offer",
    question: "What does your business sell?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Physical Products" },
      { id: "B", label: "Digital Products" },
      { id: "C", label: "Services" },
      { id: "D", label: "Both Products & Services" },
    ],
  },
  {
    id: 3,
    field: "monthly_revenue",
    question: "What is your estimated monthly business revenue?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Just starting / No revenue yet" },
      { id: "B", label: "Below ₹1 Lakh" },
      { id: "C", label: "₹1 Lakh – ₹3 Lakhs" },
      { id: "D", label: "₹3 Lakhs – ₹5 Lakhs" },
      { id: "E", label: "₹5 Lakhs – ₹10 Lakhs" },
      { id: "F", label: "₹10 Lakhs – ₹25 Lakhs" },
      { id: "G", label: "₹25 Lakhs – ₹50 Lakhs" },
      { id: "H", label: "₹50 Lakhs+" },
    ],
  },
  {
    id: 4,
    field: "business_yt_status",
    question: "Do you currently have a YouTube channel for your business?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Yes, actively uploading videos" },
      { id: "B", label: "Yes, but not uploading regularly" },
      { id: "C", label: "No, starting from scratch" },
    ],
  },
  {
    id: 5,
    field: "business_goals",
    question: "What do you want to achieve through YouTube?",
    kind: "multi",
    required: true,
    options: [
      { id: "A", label: "Increase brand awareness & reach" },
      { id: "B", label: "Generate more leads and inquiries" },
      { id: "C", label: "Increase product or service sales" },
      { id: "D", label: "Build brand trust and authority" },
      { id: "E", label: "Grow my offline business online" },
    ],
  },
  {
    id: 6,
    field: "start_timeline",
    question: "How soon are you looking to get started?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "As soon as possible" },
      { id: "B", label: "Within the next 15 days" },
      { id: "C", label: "Within the next 30 days" },
      { id: "D", label: "Just exploring my options" },
    ],
  },
  {
    id: 7,
    field: "investment_readiness",
    question:
      "If our strategy aligns with your business goals, are you willing and able to invest in professional YouTube growth services?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Yes, I'm ready to invest in my business growth" },
      { id: "B", label: "Yes, depending on the strategy and pricing" },
      { id: "C", label: "No, I'm not ready to invest right now" },
    ],
  },
  {
    id: 8,
    field: "full_name",
    question: "Full Name",
    kind: "text",
    required: true,
    placeholder: "Enter your full name",
  },
  {
    id: 9,
    field: "email",
    question: "Email Address",
    kind: "email",
    required: true,
    placeholder: "Enter your email address",
  },
  {
    id: 10,
    field: "whatsapp",
    question: "WhatsApp Number",
    hint: "India (+91) is the default. Choose another country code if needed and enter a valid mobile number.",
    kind: "whatsapp",
    required: true,
    placeholder: "Enter your mobile number",
  },
  {
    id: 11,
    field: "channel_url",
    question: "YouTube Channel Link (Optional)",
    hint: "If your business already has a channel, paste the link below — or click Continue to skip.",
    kind: "url",
    required: false,
    placeholder: "Paste your YouTube channel link (optional)",
    ctaLabel: "CONTINUE",
  },
];

export const CREATOR_QUESTIONS: QuizQuestionDef[] = [
  {
    id: 1,
    field: "creator_status",
    question: "What is your current YouTube channel status?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Planning to start a new channel" },
      { id: "B", label: "Already uploading videos regularly" },
      { id: "C", label: "Uploading videos occasionally" },
      { id: "D", label: "Inactive channel, looking to restart" },
    ],
  },
  {
    id: 2,
    field: "creator_subscribers",
    question: "How many subscribers do you currently have?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "No channel yet" },
      { id: "B", label: "Below 1,000" },
      { id: "C", label: "1,000 – 10,000" },
      { id: "D", label: "10,000 – 50,000" },
      { id: "E", label: "50,000 – 100,000" },
      { id: "F", label: "100,000 – 500,000" },
      { id: "G", label: "500,000+" },
    ],
  },
  {
    id: 3,
    field: "creator_content_type",
    question: "What type of content do you want to create?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Long-form videos" },
      { id: "B", label: "YouTube Shorts" },
      { id: "C", label: "Both Long-form & Shorts" },
      { id: "D", label: "Not sure yet, I need guidance" },
    ],
  },
  {
    id: 4,
    field: "creator_goals",
    question: "What is your primary goal with YouTube?",
    kind: "multi",
    required: true,
    options: [
      { id: "A", label: "Increase views and subscribers" },
      { id: "B", label: "Build my personal brand" },
      { id: "C", label: "Get my channel monetized" },
      { id: "D", label: "Increase YouTube revenue" },
      { id: "E", label: "Get more brand deals and sponsorships" },
      { id: "F", label: "Become a full-time content creator" },
    ],
  },
  {
    id: 5,
    field: "creator_challenges",
    question: "What is your biggest challenge on YouTube?",
    kind: "multi",
    required: true,
    options: [
      { id: "A", label: "Finding the right video topics" },
      { id: "B", label: "Getting enough views" },
      { id: "C", label: "Low click-through rate (CTR)" },
      { id: "D", label: "Low audience retention" },
      { id: "E", label: "Video editing and production" },
      { id: "F", label: "Lack of consistency" },
      { id: "G", label: "Lack of a proper growth strategy" },
      { id: "H", label: "I don't know where to start" },
    ],
  },
  {
    id: 6,
    field: "start_timeline",
    question: "How soon are you looking to get started?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "As soon as possible" },
      { id: "B", label: "Within the next 15 days" },
      { id: "C", label: "Within the next 30 days" },
      { id: "D", label: "Just exploring my options" },
    ],
  },
  {
    id: 7,
    field: "investment_readiness",
    question:
      "If our strategy aligns with your YouTube goals, are you willing and able to invest in professional channel growth services?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Yes, I'm ready to invest" },
      { id: "B", label: "Yes, depending on the strategy and pricing" },
      { id: "C", label: "No, I'm not ready to invest right now" },
    ],
  },
  {
    id: 8,
    field: "full_name",
    question: "Full Name",
    kind: "text",
    required: true,
    placeholder: "Enter your full name",
  },
  {
    id: 9,
    field: "email",
    question: "Email Address",
    kind: "email",
    required: true,
    placeholder: "Enter your email address",
  },
  {
    id: 10,
    field: "whatsapp",
    question: "WhatsApp Number",
    hint: "India (+91) is the default. Choose another country code if needed and enter a valid mobile number.",
    kind: "whatsapp",
    required: true,
    placeholder: "Enter your mobile number",
  },
  {
    id: 11,
    field: "channel_url",
    question: "YouTube Channel Link (Optional)",
    hint: "Already have a YouTube channel? Paste the link below — or click Continue to skip.",
    kind: "url",
    required: false,
    placeholder: "Paste your YouTube channel link (optional)",
    ctaLabel: "CONTINUE",
  },
];

export const AUDIT_QUESTIONS: QuizQuestionDef[] = [
  {
    id: 1,
    field: "audit_subscribers",
    question: "How many subscribers do you currently have?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Below 1,000" },
      { id: "B", label: "1,000 – 10,000" },
      { id: "C", label: "10,000 – 50,000" },
      { id: "D", label: "50,000 – 100,000" },
      { id: "E", label: "100,000 – 500,000" },
      { id: "F", label: "500,000+" },
    ],
  },
  {
    id: 2,
    field: "audit_content_type",
    question: "What type of content do you currently upload?",
    kind: "single",
    required: true,
    options: [
      { id: "A", label: "Long-form Videos" },
      { id: "B", label: "YouTube Shorts" },
      { id: "C", label: "Both Long-form & Shorts" },
    ],
  },
  {
    id: 3,
    field: "audit_problems",
    question: "What problems are you currently facing on YouTube?",
    kind: "multi",
    required: true,
    options: [
      { id: "A", label: "Low views and impressions" },
      { id: "B", label: "Low click-through rate (CTR)" },
      { id: "C", label: "Low audience retention" },
      { id: "D", label: "Slow subscriber growth" },
      { id: "E", label: "Difficulty finding video topics" },
      { id: "F", label: "Channel growth has stopped" },
      { id: "G", label: "I'm not sure what's wrong with my channel" },
    ],
  },
  {
    id: 4,
    field: "audit_focus",
    question: "What would you like us to focus on during the audit?",
    kind: "multi",
    required: true,
    options: [
      { id: "A", label: "Content strategy & topic selection" },
      { id: "B", label: "Titles & thumbnails" },
      { id: "C", label: "Scripting & audience retention" },
      { id: "D", label: "Video editing & quality" },
      { id: "E", label: "Channel branding" },
      { id: "F", label: "Complete channel analysis" },
    ],
  },
  {
    id: 5,
    field: "channel_url",
    question: "YouTube Channel Link",
    kind: "url",
    required: true,
    placeholder: "Paste your YouTube channel link",
  },
  {
    id: 6,
    field: "full_name",
    question: "Full Name",
    kind: "text",
    required: true,
    placeholder: "Enter your full name",
  },
  {
    id: 7,
    field: "email",
    question: "Email Address",
    kind: "email",
    required: true,
    placeholder: "Enter your email address",
  },
  {
    id: 8,
    field: "whatsapp",
    question: "WhatsApp Number",
    hint: "India (+91) is the default. Choose another country code if needed and enter a valid mobile number.",
    kind: "whatsapp",
    required: true,
    placeholder: "Enter your mobile number",
    ctaLabel: "SUBMIT",
  },
];

export const COUNTRY_DIAL_OPTIONS: CountryDialOption[] = [
  { code: "IN", dial: "+91", label: "India (+91)" },
  { code: "US", dial: "+1", label: "USA / Canada (+1)" },
  { code: "AE", dial: "+971", label: "UAE (+971)" },
  { code: "GB", dial: "+44", label: "UK (+44)" },
  { code: "AU", dial: "+61", label: "Australia (+61)" },
  { code: "SG", dial: "+65", label: "Singapore (+65)" },
  { code: "DE", dial: "+49", label: "Germany (+49)" },
  { code: "SA", dial: "+966", label: "Saudi Arabia (+966)" },
];

export const BRANCH_META: Record<
  ServiceType,
  {
    eyebrow: string;
    questions: QuizQuestionDef[];
    hasBooking: boolean;
  }
> = {
  business_growth: {
    eyebrow: "BUSINESS GROWTH",
    questions: BUSINESS_QUESTIONS,
    hasBooking: true,
  },
  creator_growth: {
    eyebrow: "CREATOR GROWTH",
    questions: CREATOR_QUESTIONS,
    hasBooking: true,
  },
  channel_audit: {
    eyebrow: "CHANNEL AUDIT",
    questions: AUDIT_QUESTIONS,
    hasBooking: false,
  },
};

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function normalizeWhatsApp(dialCode: string, localDigits: string): string {
  const cleanDial = dialCode.replace(/[^\d+]/g, "");
  const cleanDigits = localDigits.replace(/\D/g, "").replace(/^0+/, "");
  return `${cleanDial.startsWith("+") ? cleanDial : `+${cleanDial}`}${cleanDigits}`;
}

export function isValidWhatsApp(dialCode: string, localDigits: string): boolean {
  const cleanDigits = localDigits.replace(/\D/g, "").replace(/^0+/, "");
  if (dialCode === "+91") {
    return /^[6-9]\d{9}$/.test(cleanDigits);
  }
  const e164 = normalizeWhatsApp(dialCode, cleanDigits);
  return /^\+[1-9]\d{6,14}$/.test(e164);
}

export function isValidChannelUrl(value: string, required: boolean): boolean {
  const clean = value.trim();
  if (!clean) return !required;
  return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/i.test(clean) || /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(clean);
}

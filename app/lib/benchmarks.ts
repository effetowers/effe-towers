// Directional industry benchmarks used to power the Revenue Leak calculator.
// These are modeled estimates, not verified external data — tune as real client data comes in.

export const BUSINESS_TYPES = [
  "Marketing / creative agency",
  "Management consulting",
  "IT services / MSP",
  "Staffing & recruiting",
  "Financial advisory",
  "Other professional services",
] as const;
export type BusinessType = (typeof BUSINESS_TYPES)[number];

// Leads-per-team-member-per-month a firm of this type should generate, at baseline.
export const LEADS_PER_PERSON: Record<BusinessType, number> = {
  "Marketing / creative agency": 1.4,
  "Management consulting": 0.9,
  "IT services / MSP": 1.1,
  "Staffing & recruiting": 1.8,
  "Financial advisory": 0.8,
  "Other professional services": 1.1,
};

// Typical close rate on genuinely qualified leads, by category.
export const CLOSE_RATE_BENCHMARK: Record<BusinessType, number> = {
  "Marketing / creative agency": 0.28,
  "Management consulting": 0.22,
  "IT services / MSP": 0.25,
  "Staffing & recruiting": 0.30,
  "Financial advisory": 0.20,
  "Other professional services": 0.25,
};

export const LOCATIONS = [
  "United States / Canada",
  "United Kingdom / Ireland",
  "European Union",
  "Australia / New Zealand",
  "Africa",
  "Asia",
  "Latin America",
  "Other",
] as const;
export type Location = (typeof LOCATIONS)[number];

// Rough multiplier on lead-generation benchmark reflecting market density/pricing power by region.
export const LOCATION_MULTIPLIER: Record<Location, number> = {
  "United States / Canada": 1.0,
  "United Kingdom / Ireland": 0.95,
  "European Union": 0.9,
  "Australia / New Zealand": 0.9,
  "Africa": 0.8,
  "Asia": 0.85,
  "Latin America": 0.8,
  "Other": 0.85,
};

export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "GBP", symbol: "£", label: "GBP (£)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
  { code: "CAD", symbol: "$", label: "CAD ($)" },
  { code: "AUD", symbol: "$", label: "AUD ($)" },
  { code: "NGN", symbol: "₦", label: "NGN (₦)" },
  { code: "INR", symbol: "₹", label: "INR (₹)" },
  { code: "ZAR", symbol: "R", label: "ZAR (R)" },
  { code: "OTHER", symbol: "", label: "Other" },
] as const;

export const LEAD_CHANNELS = [
  "Client referrals",
  "Content & SEO",
  "LinkedIn outreach",
  "Paid advertising",
  "Cold email / outbound",
  "Events & networking",
  "Other",
] as const;
export type LeadChannel = (typeof LEAD_CHANNELS)[number];

export const CHANNEL_WEIGHT: Record<LeadChannel, number> = {
  "Client referrals": 0.22,
  "Content & SEO": 0.18,
  "LinkedIn outreach": 0.16,
  "Paid advertising": 0.20,
  "Cold email / outbound": 0.14,
  "Events & networking": 0.12,
  "Other": 0.08,
};
// Floor so a firm with zero active channels still assumes some baseline referral trickle.
export const CHANNEL_SCORE_FLOOR = 0.3;

export function spendMultiplier(monthlySpend: number): number {
  if (monthlySpend <= 0) return 0.75;
  if (monthlySpend >= 5000) return 1.12;
  return 0.75 + (1.12 - 0.75) * (monthlySpend / 5000);
}

export const RESPONSE_TIME_OPTIONS = [
  "Under 5 minutes",
  "Within 1 hour",
  "1 to 4 hours",
  "4 to 24 hours",
  "More than 24 hours",
] as const;
export type ResponseTimeOption = (typeof RESPONSE_TIME_OPTIONS)[number];

// Degradation multiplier on achievable close rate, based on widely-cited lead response research.
export const RESPONSE_TIME_MULTIPLIER: Record<ResponseTimeOption, number> = {
  "Under 5 minutes": 1.0,
  "Within 1 hour": 0.85,
  "1 to 4 hours": 0.6,
  "4 to 24 hours": 0.35,
  "More than 24 hours": 0.17,
};

export function followUpMultiplier(touches: number): number {
  const capped = Math.min(Math.max(touches, 0), 12);
  return 0.2 + (0.95 - 0.2) * (capped / 12);
}

// Cap on how much of a close-rate "undo" any single degradation factor can imply.
export const MAX_MULTIPLIER_RATIO = 3.5;

export const WORKFLOWS = [
  { key: "proposals", label: "Writing proposals and quotes", sub: "First draft, revisions, formatting, sending", defaultHours: 5 },
  { key: "onboarding", label: "Client onboarding and setup", sub: "Welcome packs, access, briefing, kickoff prep", defaultHours: 4 },
  { key: "reporting", label: "Status reports and client updates", sub: "Compiling, formatting, sending regular reports", defaultHours: 4 },
  { key: "invoicing", label: "Invoicing and payment chasing", sub: "Generating, sending, following up on overdue payments", defaultHours: 3 },
  { key: "scheduling", label: "Scheduling and coordination", sub: "Booking meetings, reminders, calendar management", defaultHours: 3 },
  { key: "dataEntry", label: "Data entry and tool updating", sub: "Moving data between platforms, logging work, updating CRM", defaultHours: 3 },
] as const;
export type WorkflowKey = (typeof WORKFLOWS)[number]["key"];

export const WEEKS_PER_MONTH = 4.33;
export const AUTOMATABLE_RATE = 0.78; // conservative industry automation rate
export const ADMIN_CAPACITY_BEST_IN_CLASS = 0.08;
export const ADMIN_CAPACITY_INDUSTRY_AVERAGE = 0.25;

export const LIFESPAN_OPTIONS = [
  "Under 3 months",
  "3 to 6 months",
  "6 to 12 months",
  "1 to 2 years",
  "2 years or more",
] as const;
export type LifespanOption = (typeof LIFESPAN_OPTIONS)[number];

export const LIFESPAN_MONTHS: Record<LifespanOption, number> = {
  "Under 3 months": 3,
  "3 to 6 months": 5,
  "6 to 12 months": 9,
  "1 to 2 years": 18,
  "2 years or more": 30,
};

export const INDUSTRY_AVG_LIFESPAN_MONTHS_LOW = 14;
export const INDUSTRY_AVG_LIFESPAN_MONTHS_HIGH = 18;

export const EARLY_WARNING_OPTIONS = [
  "We almost always know in advance — we have signals and systems",
  "We sometimes catch it when clients go quiet",
  "We rarely know until they raise it",
  "We find out when they email to cancel",
] as const;
export type EarlyWarningOption = (typeof EARLY_WARNING_OPTIONS)[number];

export const EARLY_WARNING_RISK: Record<EarlyWarningOption, number> = {
  "We almost always know in advance — we have signals and systems": 5,
  "We sometimes catch it when clients go quiet": 20,
  "We rarely know until they raise it": 35,
  "We find out when they email to cancel": 50,
};

export const COMMUNICATION_OPTIONS = [
  "Weekly",
  "Fortnightly",
  "Monthly",
  "Quarterly",
  "Only when clients contact us",
  "We don't have a structured rhythm",
] as const;
export type CommunicationOption = (typeof COMMUNICATION_OPTIONS)[number];

export const COMMUNICATION_RISK: Record<CommunicationOption, number> = {
  "Weekly": 5,
  "Fortnightly": 12,
  "Monthly": 20,
  "Quarterly": 32,
  "Only when clients contact us": 45,
  "We don't have a structured rhythm": 50,
};

export function riskLabel(score: number): "Low" | "Medium" | "High" | "Critical" {
  if (score < 25) return "Low";
  if (score < 50) return "Medium";
  if (score < 75) return "High";
  return "Critical";
}

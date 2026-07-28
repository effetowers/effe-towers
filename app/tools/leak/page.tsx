"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  BUSINESS_TYPES, LOCATIONS, CURRENCIES, LEAD_CHANNELS, RESPONSE_TIME_OPTIONS,
  WORKFLOWS, LIFESPAN_OPTIONS, EARLY_WARNING_OPTIONS, COMMUNICATION_OPTIONS,
  BusinessType, Location, LeadChannel, ResponseTimeOption, WorkflowKey,
  LifespanOption, EarlyWarningOption, CommunicationOption,
} from "@/app/lib/benchmarks";

const BLACK = "#080808";
const WHITE = "#ffffff";
const GRAY  = "#f4f4f4";
const HONEY = "#E8C97A";
const MUTED = "#737373";

const SCAN_MESSAGES = [
  "Reading your answers...",
  "Scanning your website...",
  "Running the revenue pipeline model...",
  "Running the operations model...",
  "Running the retention model...",
  "Building your report...",
];

type FormState = {
  url: string;
  currencyCode: string;
  businessType: BusinessType | "";
  location: Location | "";
  teamSize: number;
  monthlyRevenue: string;
  avgContractValue: string;
  billableRate: string;
  activeChannels: LeadChannel[];
  monthlyLeadGenSpend: string;
  totalLeadsPerMonth: number;
  qualifiedPct: number;
  closeRatePct: number;
  responseTime: ResponseTimeOption | "";
  followUpTouches: number;
  workflowHours: Record<WorkflowKey, number>;
  activeClients: number;
  lostClients: number;
  avgMonthlyRevenuePerClient: string;
  clientLifespan: LifespanOption | "";
  earlyWarning: EarlyWarningOption | "";
  communication: CommunicationOption | "";
};

const DEFAULT_FORM: FormState = {
  url: "",
  currencyCode: "",
  businessType: "",
  location: "",
  teamSize: 12,
  monthlyRevenue: "",
  avgContractValue: "",
  billableRate: "",
  activeChannels: [],
  monthlyLeadGenSpend: "0",
  totalLeadsPerMonth: 10,
  qualifiedPct: 50,
  closeRatePct: 25,
  responseTime: "",
  followUpTouches: 3,
  workflowHours: { proposals: 5, onboarding: 4, reporting: 4, invoicing: 3, scheduling: 3, dataEntry: 3 },
  activeClients: 18,
  lostClients: 4,
  avgMonthlyRevenuePerClient: "",
  clientLifespan: "",
  earlyWarning: "",
  communication: "",
};

type Recommendation = { action: string; impact_note: string };
type LeakResult = {
  currencySymbol: string;
  company_name: string;
  headlineMonthlyGap: number;
  revenue: { monthlyTotal: number; sourceLeadGen: number; sourceResponse: number; sourceFollowUp: number; benchmarkLeads: number; actualLeads: number; qualifiedLeadsActual: number; closeRateBenchmark: number; actualRevenueFromLeads: number };
  operations: { monthlyTotal: number; totalAdminHoursMonth: number; automatableHoursMonth: number; adminPctOfCapacity: number; bestInClassPct: number; industryAvgPct: number };
  retention: { monthlyTotal: number; annualChurnRate: number; annualChurnRevenue: number; clientLTV: number; revenueSavedAt30: number; revenueSavedAt50: number; valueOf6MonthExtension: number; valueOf12MonthExtension: number; industryLifespanLow: number; industryLifespanHigh: number; riskScore: number; riskLabel: string };
  panels: { key: string; label: string; amount: number; pctOfTotal: number }[];
  recommendations: Recommendation[];
  ceiling_statement: string;
};

type State =
  | { phase: "quiz" }
  | { phase: "scanning"; messageIndex: number }
  | { phase: "result"; result: LeakResult }
  | { phase: "error"; message: string };

function fmt(n: number, symbol: string): string {
  const rounded = Math.round(n);
  return `${symbol}${rounded.toLocaleString()}`;
}

function Card({ children }: { children: React.ReactNode }) {
  return <div style={{ background: WHITE, borderRadius: 16, border: "0.5px solid #e0e0e0", padding: "32px 36px", marginBottom: 20 }}>{children}</div>;
}

function FieldLabel({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <p style={{ fontSize: 14, color: BLACK, fontWeight: 600, marginBottom: sub ? 4 : 0 }}>{label}</p>
      {sub && <p style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.6 }}>{sub}</p>}
    </div>
  );
}

function SliderField({ label, sub, value, min, max, step = 1, onChange, display }: {
  label: string; sub?: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; display?: (v: number) => string;
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <FieldLabel label={label} sub={sub} />
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ flex: 1, accentColor: HONEY }} />
        <span style={{ fontSize: 13, fontWeight: 700, color: BLACK, minWidth: 64, textAlign: "right" }}>
          {display ? display(value) : value}
        </span>
      </div>
    </div>
  );
}

function NumberField({ label, sub, value, onChange, prefix, placeholder, type = "number" }: {
  label: string; sub?: string; value: string; onChange: (v: string) => void; prefix?: string; placeholder?: string; type?: "number" | "text";
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <FieldLabel label={label} sub={sub} />
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {prefix && <span style={{ fontSize: 15, color: MUTED, fontWeight: 600 }}>{prefix}</span>}
        <input type={type} value={value} placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          style={{ width: "100%", fontSize: 15, padding: "11px 16px", borderRadius: 10, border: "1px solid #d0d0d0", outline: "none", color: BLACK, background: GRAY, fontFamily: "inherit", boxSizing: "border-box" }} />
      </div>
    </div>
  );
}

function ChipSingle<T extends string>({ label, sub, options, value, onChange }: {
  label: string; sub?: string; options: readonly T[]; value: T | ""; onChange: (v: T) => void;
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <FieldLabel label={label} sub={sub} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map((opt) => (
          <button key={opt} type="button" onClick={() => onChange(opt)}
            style={{
              fontSize: 13, fontWeight: 600, padding: "9px 16px", borderRadius: 8, cursor: "pointer",
              border: value === opt ? `1.5px solid ${HONEY}` : "1px solid #d0d0d0",
              background: value === opt ? `${HONEY}20` : GRAY,
              color: value === opt ? "#8a6d1f" : BLACK,
            }}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function ChipMulti<T extends string>({ label, sub, options, values, onToggle }: {
  label: string; sub?: string; options: readonly T[]; values: T[]; onToggle: (v: T) => void;
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <FieldLabel label={label} sub={sub} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map((opt) => {
          const selected = values.includes(opt);
          return (
            <button key={opt} type="button" onClick={() => onToggle(opt)}
              style={{
                fontSize: 13, fontWeight: 600, padding: "9px 16px", borderRadius: 8, cursor: "pointer",
                border: selected ? `1.5px solid ${HONEY}` : "1px solid #d0d0d0",
                background: selected ? `${HONEY}20` : GRAY,
                color: selected ? "#8a6d1f" : BLACK,
              }}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SelectField<T extends string>({ label, sub, options, value, onChange, placeholder = "Select..." }: {
  label: string; sub?: string; options: readonly T[]; value: T | ""; onChange: (v: T) => void; placeholder?: string;
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <FieldLabel label={label} sub={sub} />
      <select value={value} onChange={(e) => onChange(e.target.value as T)}
        style={{ width: "100%", fontSize: 15, padding: "11px 16px", borderRadius: 10, border: "1px solid #d0d0d0", outline: "none", color: value ? BLACK : MUTED, background: GRAY, fontFamily: "inherit", boxSizing: "border-box" }}>
        <option value="" disabled>{placeholder}</option>
        {options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  );
}

const STEP_TITLES = ["Your business", "Your revenue pipeline", "Your operations", "Your client retention"];

export default function RevenueLeakPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [stepError, setStepError] = useState("");
  const [state, setState] = useState<State>({ phase: "quiz" });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const currencySymbol = CURRENCIES.find((c) => c.code === form.currencyCode)?.symbol ?? "";

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setStepError("");
  }

  function toggleChannel(ch: LeadChannel) {
    setForm((prev) => ({
      ...prev,
      activeChannels: prev.activeChannels.includes(ch) ? prev.activeChannels.filter((c) => c !== ch) : [...prev.activeChannels, ch],
    }));
  }

  function setWorkflowHours(key: WorkflowKey, value: number) {
    setForm((prev) => ({ ...prev, workflowHours: { ...prev.workflowHours, [key]: value } }));
  }

  function validateStep(): string | null {
    if (step === 0) {
      if (!form.currencyCode) return "Please select your currency.";
      if (!form.businessType) return "Please select your business type.";
      if (!form.location) return "Please select your location.";
      if (!form.monthlyRevenue || Number(form.monthlyRevenue) <= 0) return "Please enter your monthly revenue.";
      if (!form.avgContractValue || Number(form.avgContractValue) <= 0) return "Please enter your average contract value.";
      if (!form.billableRate || Number(form.billableRate) <= 0) return "Please enter your billable/charge-out rate.";
    }
    if (step === 1) {
      if (!form.responseTime) return "Please select your average lead response time.";
    }
    if (step === 3) {
      if (!form.clientLifespan) return "Please select your average client lifespan.";
      if (!form.earlyWarning) return "Please select an early warning option.";
      if (!form.communication) return "Please select a communication frequency.";
      if (!form.avgMonthlyRevenuePerClient || Number(form.avgMonthlyRevenuePerClient) <= 0) return "Please enter average monthly revenue per client.";
    }
    return null;
  }

  function next() {
    const err = validateStep();
    if (err) { setStepError(err); return; }
    setStepError("");
    if (step < 3) setStep(step + 1);
    else runScan();
  }

  function back() {
    setStepError("");
    if (step > 0) setStep(step - 1);
  }

  async function runScan() {
    setState({ phase: "scanning", messageIndex: 0 });
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx = Math.min(idx + 1, SCAN_MESSAGES.length - 1);
      setState({ phase: "scanning", messageIndex: idx });
    }, 3000);

    try {
      const res = await fetch("/api/leak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: form.url || undefined,
          answers: {
            currencySymbol,
            businessType: form.businessType,
            location: form.location,
            teamSize: form.teamSize,
            monthlyRevenue: Number(form.monthlyRevenue),
            avgContractValue: Number(form.avgContractValue),
            billableRate: Number(form.billableRate),
            activeChannels: form.activeChannels,
            monthlyLeadGenSpend: Number(form.monthlyLeadGenSpend || 0),
            totalLeadsPerMonth: form.totalLeadsPerMonth,
            qualifiedPct: form.qualifiedPct / 100,
            closeRate: form.closeRatePct / 100,
            responseTime: form.responseTime,
            followUpTouches: form.followUpTouches,
            workflowHours: form.workflowHours,
            activeClients: form.activeClients,
            lostClients: form.lostClients,
            avgMonthlyRevenuePerClient: Number(form.avgMonthlyRevenuePerClient),
            clientLifespan: form.clientLifespan,
            earlyWarning: form.earlyWarning,
            communication: form.communication,
          },
        }),
      });
      if (intervalRef.current) clearInterval(intervalRef.current);
      const data = await res.json();
      if (!res.ok) {
        setState({ phase: "error", message: data.message ?? "Something went wrong. Please try again." });
        return;
      }
      setState({ phase: "result", result: data.result as LeakResult });
    } catch {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setState({ phase: "error", message: "Our calculator is temporarily unavailable. Please try again in a few minutes." });
    }
  }

  function reset() {
    setState({ phase: "quiz" });
    setStep(0);
    setForm(DEFAULT_FORM);
    setStepError("");
  }

  const totalWorkflowHoursWeek = Object.values(form.workflowHours).reduce((s, h) => s + h, 0);
  const liveMonthlyCost = totalWorkflowHoursWeek * 4.33 * Number(form.billableRate || 0);

  return (
    <div style={{ background: WHITE, paddingTop: 64 }}>

      {/* HERO */}
      <section className="sp" style={{ background: BLACK, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 70% 50%, rgba(232,201,122,0.08) 0%, transparent 60%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <Link href="/tools" style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontWeight: 500 }}>← Tools</Link>
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 12 }}>/</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Revenue Leak Finder</span>
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(232,201,122,0.25)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 32 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: HONEY, letterSpacing: "0.06em", textTransform: "uppercase" }}>Revenue Generation · Free</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0, color: WHITE, maxWidth: 760, marginBottom: 20 }}>
            Where am I losing money without realizing it?
          </h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 580 }}>
            Ten quick questions about your pipeline, operations, and retention. We calculate your monthly revenue gap across all three — with a specific number, not a guess.
          </p>
        </div>
      </section>

      {/* QUIZ */}
      {state.phase === "quiz" && (
        <section className="sp-s" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container" style={{ maxWidth: 680 }}>

            {/* progress */}
            <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
              {STEP_TITLES.map((t, i) => (
                <div key={t} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? HONEY : "#e0e0e0" }} />
              ))}
            </div>
            <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 20 }}>
              Step {step + 1} of 4 · {STEP_TITLES[step]}
            </p>

            <Card>
              {step === 0 && (
                <>
                  <NumberField label="Your company website (optional)" sub="If you'd like us to pull extra context from your site." value={form.url} onChange={(v) => set("url", v)} placeholder="yourcompany.com" type="text" />
                  <SelectField label="What currency do you operate in?" options={CURRENCIES.map((c) => c.code)} value={form.currencyCode} onChange={(v) => set("currencyCode", v)} />
                  <SelectField label="What type of business do you run?" options={BUSINESS_TYPES} value={form.businessType} onChange={(v) => set("businessType", v)} />
                  <SelectField label="Where is your business based?" options={LOCATIONS} value={form.location} onChange={(v) => set("location", v)} />
                  <SliderField label="Team size" sub="Include everyone doing client-facing or billable work, including yourself." value={form.teamSize} min={2} max={75} onChange={(v) => set("teamSize", v)} display={(v) => `${v} people`} />
                  <NumberField label="Monthly revenue" sub="What the business currently generates each month." value={form.monthlyRevenue} onChange={(v) => set("monthlyRevenue", v)} prefix={currencySymbol} placeholder="e.g. 35000" />
                  <NumberField label="Average contract value" sub="Total value of a typical new client — setup plus first three months, or an annual retainer." value={form.avgContractValue} onChange={(v) => set("avgContractValue", v)} prefix={currencySymbol} placeholder="e.g. 9000" />
                  <NumberField label="Billable / charge-out rate" sub="Your charge-out or internal cost rate per hour." value={form.billableRate} onChange={(v) => set("billableRate", v)} prefix={currencySymbol + "/hr"} placeholder="e.g. 125" />
                </>
              )}

              {step === 1 && (
                <>
                  <ChipMulti label="How do you currently generate leads?" sub="Select everything active, even if occasional." options={LEAD_CHANNELS} values={form.activeChannels} onToggle={toggleChannel} />
                  <NumberField label="Monthly lead generation spend" value={form.monthlyLeadGenSpend} onChange={(v) => set("monthlyLeadGenSpend", v)} prefix={currencySymbol} />
                  <SliderField label="Total leads per month" value={form.totalLeadsPerMonth} min={0} max={100} onChange={(v) => set("totalLeadsPerMonth", v)} />
                  <SliderField label="Percentage genuinely qualified" sub="Real budget, real need, real decision-making authority — not just a form fill." value={form.qualifiedPct} min={10} max={100} onChange={(v) => set("qualifiedPct", v)} display={(v) => `${v}%`} />
                  <SliderField label="Close rate on qualified leads" sub="Of every 10 genuinely qualified leads, how many become paying clients." value={form.closeRatePct} min={5} max={70} onChange={(v) => set("closeRatePct", v)} display={(v) => `${v}%`} />
                  <ChipSingle label="Average lead response time" options={RESPONSE_TIME_OPTIONS} value={form.responseTime} onChange={(v) => set("responseTime", v)} />
                  <SliderField label="Follow-up touches before giving up" value={form.followUpTouches} min={0} max={15} onChange={(v) => set("followUpTouches", v)} />
                  <div style={{ background: `${HONEY}15`, border: `0.5px solid ${HONEY}40`, borderRadius: 10, padding: "14px 18px" }}>
                    <p style={{ fontSize: 12.5, color: "#8a6d1f", lineHeight: 1.6 }}>Industry data: 80% of B2B sales close after 5 or more touches. Most firms stop at 2-3. The optimal sequence is 8-12 touches over 21-28 days.</p>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <p style={{ fontSize: 13, color: MUTED, marginBottom: 24, lineHeight: 1.7 }}>How many hours per week does your team spend on each of these — across the whole team, not per person? Even rough estimates produce a meaningful result.</p>
                  {WORKFLOWS.map((wf) => (
                    <SliderField key={wf.key} label={wf.label} sub={wf.sub} value={form.workflowHours[wf.key]} min={0} max={20} onChange={(v) => setWorkflowHours(wf.key, v)} display={(v) => `${v} hrs/wk`} />
                  ))}
                  <div style={{ background: BLACK, borderRadius: 12, padding: "20px 24px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                    <div>
                      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Total team hours/week</p>
                      <p style={{ fontSize: 22, color: WHITE, fontWeight: 800 }}>{totalWorkflowHoursWeek} hrs</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Estimated monthly cost</p>
                      <p style={{ fontSize: 22, color: HONEY, fontWeight: 800 }}>{fmt(liveMonthlyCost, currencySymbol)}</p>
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <SliderField label="Active clients currently" value={form.activeClients} min={1} max={100} onChange={(v) => set("activeClients", v)} />
                  <SliderField label="Clients lost in the past 12 months" sub="Ended a retainer, chose not to renew, or moved to a competitor." value={form.lostClients} min={0} max={30} onChange={(v) => set("lostClients", v)} />
                  <NumberField label="Average monthly revenue per client" sub="Your average retainer or recurring monthly billing, not total project value." value={form.avgMonthlyRevenuePerClient} onChange={(v) => set("avgMonthlyRevenuePerClient", v)} prefix={currencySymbol} placeholder="e.g. 3500" />
                  <ChipSingle label="Average client lifespan" sub="Think about the clients you've lost, not your longest-standing ones." options={LIFESPAN_OPTIONS} value={form.clientLifespan} onChange={(v) => set("clientLifespan", v)} />
                  <ChipSingle label="When a client is unhappy, do you usually know before they tell you?" options={EARLY_WARNING_OPTIONS} value={form.earlyWarning} onChange={(v) => set("earlyWarning", v)} />
                  <ChipSingle label="How often does your team proactively contact clients without being asked?" options={COMMUNICATION_OPTIONS} value={form.communication} onChange={(v) => set("communication", v)} />
                </>
              )}

              {stepError && <p style={{ fontSize: 13, color: "#E57373", marginTop: 4, marginBottom: 12 }}>{stepError}</p>}

              <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                {step > 0 && (
                  <button onClick={back} style={{ flex: "0 0 auto", background: GRAY, color: BLACK, fontSize: 14, fontWeight: 700, padding: "13px 22px", borderRadius: 10, border: "1px solid #d0d0d0", cursor: "pointer" }}>
                    ← Back
                  </button>
                )}
                <button onClick={next} style={{ flex: 1, background: HONEY, color: BLACK, fontSize: 14, fontWeight: 700, padding: "13px 24px", borderRadius: 10, border: "none", cursor: "pointer" }}>
                  {step < 3 ? "Continue →" : "Calculate my revenue gap →"}
                </button>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* SCANNING */}
      {state.phase === "scanning" && (
        <section className="sp-s" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container" style={{ maxWidth: 680 }}>
            <div style={{ background: WHITE, borderRadius: 16, border: "0.5px solid #e0e0e0", padding: "56px 36px", textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 32 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: HONEY, animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                ))}
              </div>
              <p style={{ fontSize: 16, fontWeight: 600, color: BLACK, marginBottom: 12 }}>Calculating your revenue gap...</p>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7 }}>{SCAN_MESSAGES[state.messageIndex]}</p>
            </div>
          </div>
        </section>
      )}

      {/* ERROR */}
      {state.phase === "error" && (
        <section className="sp-s" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container" style={{ maxWidth: 680 }}>
            <div style={{ background: WHITE, borderRadius: 16, border: "0.5px solid #e0e0e0", padding: "48px 36px", textAlign: "center" }}>
              <p style={{ fontSize: 15, color: BLACK, fontWeight: 600, marginBottom: 12 }}>Something went wrong</p>
              <p style={{ fontSize: 14, color: MUTED, marginBottom: 28, lineHeight: 1.7 }}>{state.message}</p>
              <button onClick={reset} style={{ background: BLACK, color: WHITE, fontSize: 14, fontWeight: 700, padding: "12px 24px", borderRadius: 10, border: "none", cursor: "pointer" }}>Try again</button>
            </div>
          </div>
        </section>
      )}

      {/* RESULT */}
      {state.phase === "result" && (
        <section className="sp-s" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container" style={{ maxWidth: 780 }}>

            {/* Headline */}
            <div style={{ background: BLACK, borderRadius: 16, padding: "40px 36px", marginBottom: 24, textAlign: "center" }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: HONEY, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>{state.result.company_name} · Total monthly gap</p>
              <p style={{ fontSize: "clamp(40px, 7vw, 64px)", fontWeight: 800, color: WHITE, letterSpacing: "-0.03em", marginBottom: 14 }}>
                {fmt(state.result.headlineMonthlyGap, state.result.currencySymbol)}<span style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", fontWeight: 600 }}> / month</span>
              </p>
              <p style={{ fontSize: 14.5, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, maxWidth: 480, margin: "0 auto 8px" }}>
                This is revenue {state.result.company_name} is losing every month — calculated from your own numbers across pipeline, operations, and retention.
              </p>
              <button onClick={reset} style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", background: "none", border: "none", cursor: "pointer", padding: 0, marginTop: 8 }}>← Run another scan</button>
            </div>

            {/* Panels ranked */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
              {state.result.panels.map((p, i) => (
                <div key={p.key} style={{ background: WHITE, borderRadius: 14, border: i === 0 ? `1.5px solid ${HONEY}` : "0.5px solid #e0e0e0", padding: "24px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 700, color: i === 0 ? HONEY : MUTED, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>{i === 0 ? "Biggest source" : `#${i + 1}`}</p>
                    <p style={{ fontSize: 17, fontWeight: 800, color: BLACK }}>{p.label}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: 22, fontWeight: 800, color: BLACK }}>{fmt(p.amount, state.result.currencySymbol)}</p>
                    <p style={{ fontSize: 12, color: MUTED }}>{Math.round(p.pctOfTotal * 100)}% of total gap</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Detail cards */}
            <div className="col-3" style={{ marginBottom: 24 }}>
              <div style={{ background: WHITE, borderRadius: 12, border: "0.5px solid #e0e0e0", padding: "20px 20px" }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>Revenue pipeline</p>
                <p style={{ fontSize: 13, color: BLACK, lineHeight: 1.8 }}>
                  Benchmark leads/mo: <b>{Math.round(state.result.revenue.benchmarkLeads)}</b><br />
                  Actual leads/mo: <b>{state.result.revenue.actualLeads}</b><br />
                  Close rate benchmark: <b>{Math.round(state.result.revenue.closeRateBenchmark * 100)}%</b>
                </p>
              </div>
              <div style={{ background: WHITE, borderRadius: 12, border: "0.5px solid #e0e0e0", padding: "20px 20px" }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>Operations</p>
                <p style={{ fontSize: 13, color: BLACK, lineHeight: 1.8 }}>
                  Admin hours/mo: <b>{Math.round(state.result.operations.totalAdminHoursMonth)}</b><br />
                  Automatable hours: <b>{Math.round(state.result.operations.automatableHoursMonth)}</b><br />
                  Admin % of capacity: <b>{Math.round(state.result.operations.adminPctOfCapacity * 100)}%</b> (best-in-class {Math.round(state.result.operations.bestInClassPct * 100)}%)
                </p>
              </div>
              <div style={{ background: WHITE, borderRadius: 12, border: "0.5px solid #e0e0e0", padding: "20px 20px" }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>Retention</p>
                <p style={{ fontSize: 13, color: BLACK, lineHeight: 1.8 }}>
                  Annual churn rate: <b>{Math.round(state.result.retention.annualChurnRate * 100)}%</b><br />
                  Risk score: <b>{state.result.retention.riskScore}/100 — {state.result.retention.riskLabel}</b><br />
                  Industry lifespan: <b>{state.result.retention.industryLifespanLow}-{state.result.retention.industryLifespanHigh} mo</b>
                </p>
              </div>
            </div>

            {/* Recommendations */}
            <div style={{ background: WHITE, borderRadius: 14, border: "0.5px solid #e0e0e0", padding: "28px 32px", marginBottom: 24 }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 18 }}>Priority recommendations, ranked by impact</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {state.result.recommendations.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: MUTED, background: GRAY, borderRadius: 6, padding: "3px 8px", flexShrink: 0, marginTop: 2 }}>{i + 1}</span>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 700, color: BLACK, marginBottom: 4 }}>{r.action}</p>
                      <p style={{ fontSize: 13.5, color: MUTED, lineHeight: 1.7 }}>{r.impact_note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ceiling + CTA */}
            <div style={{ background: BLACK, borderRadius: 16, padding: "36px 36px" }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>What's next</p>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 28 }}>{state.result.ceiling_statement}</p>
              <Link href="/call" style={{ display: "inline-block", background: HONEY, color: BLACK, fontSize: 14, fontWeight: 700, padding: "13px 26px", borderRadius: 10 }}>
                Book a free strategy call →
              </Link>
            </div>

          </div>
        </section>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
      `}</style>

    </div>
  );
}

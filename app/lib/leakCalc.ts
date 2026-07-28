import {
  BusinessType, Location, LeadChannel, ResponseTimeOption, LifespanOption,
  EarlyWarningOption, CommunicationOption, WorkflowKey,
  LEADS_PER_PERSON, CLOSE_RATE_BENCHMARK, LOCATION_MULTIPLIER, CHANNEL_WEIGHT,
  CHANNEL_SCORE_FLOOR, spendMultiplier, RESPONSE_TIME_MULTIPLIER, followUpMultiplier,
  MAX_MULTIPLIER_RATIO, WEEKS_PER_MONTH, AUTOMATABLE_RATE,
  ADMIN_CAPACITY_BEST_IN_CLASS, ADMIN_CAPACITY_INDUSTRY_AVERAGE,
  LIFESPAN_MONTHS, INDUSTRY_AVG_LIFESPAN_MONTHS_LOW, INDUSTRY_AVG_LIFESPAN_MONTHS_HIGH,
  EARLY_WARNING_RISK, COMMUNICATION_RISK, riskLabel,
} from "@/app/lib/benchmarks";

export type LeakAnswers = {
  currencySymbol: string;
  businessType: BusinessType;
  location: Location;
  teamSize: number;
  monthlyRevenue: number;
  avgContractValue: number;
  billableRate: number;
  activeChannels: LeadChannel[];
  monthlyLeadGenSpend: number;
  totalLeadsPerMonth: number;
  qualifiedPct: number;
  closeRate: number;
  responseTime: ResponseTimeOption;
  followUpTouches: number;
  workflowHours: Record<WorkflowKey, number>;
  activeClients: number;
  lostClients: number;
  avgMonthlyRevenuePerClient: number;
  clientLifespan: LifespanOption;
  earlyWarning: EarlyWarningOption;
  communication: CommunicationOption;
};

export type LeakReport = {
  currencySymbol: string;
  headlineMonthlyGap: number;
  revenue: {
    monthlyTotal: number;
    sourceLeadGen: number;
    sourceResponse: number;
    sourceFollowUp: number;
    benchmarkLeads: number;
    actualLeads: number;
    qualifiedLeadsActual: number;
    closeRateBenchmark: number;
    actualRevenueFromLeads: number;
  };
  operations: {
    monthlyTotal: number;
    totalAdminHoursMonth: number;
    automatableHoursMonth: number;
    adminPctOfCapacity: number;
    bestInClassPct: number;
    industryAvgPct: number;
  };
  retention: {
    monthlyTotal: number;
    annualChurnRate: number;
    annualChurnRevenue: number;
    clientLTV: number;
    revenueSavedAt30: number;
    revenueSavedAt50: number;
    valueOf6MonthExtension: number;
    valueOf12MonthExtension: number;
    industryLifespanLow: number;
    industryLifespanHigh: number;
    riskScore: number;
    riskLabel: string;
  };
  panels: { key: "revenue" | "operations" | "retention"; label: string; amount: number; pctOfTotal: number }[];
};

function channelScore(channels: LeadChannel[]): number {
  const sum = channels.reduce((acc, c) => acc + CHANNEL_WEIGHT[c], 0);
  return Math.max(CHANNEL_SCORE_FLOOR, Math.min(sum, 1.0));
}

function degradationRatio(multiplier: number): number {
  if (multiplier <= 0) return MAX_MULTIPLIER_RATIO;
  return Math.min(1 / multiplier - 1, MAX_MULTIPLIER_RATIO);
}

export function calcLeakReport(a: LeakAnswers): LeakReport {
  // --- Revenue pipeline ---
  const qualifiedLeadsActual = a.totalLeadsPerMonth * a.qualifiedPct;
  const actualRevenueFromLeads = qualifiedLeadsActual * a.closeRate * a.avgContractValue;

  const chScore = channelScore(a.activeChannels);
  const spendMult = spendMultiplier(a.monthlyLeadGenSpend);
  const benchmarkLeads = a.teamSize * LEADS_PER_PERSON[a.businessType] * LOCATION_MULTIPLIER[a.location] * chScore * spendMult;
  const leadGenGapLeads = Math.max(0, benchmarkLeads - a.totalLeadsPerMonth);
  const sourceLeadGen = leadGenGapLeads * a.qualifiedPct * a.closeRate * a.avgContractValue;

  const responseRatio = degradationRatio(RESPONSE_TIME_MULTIPLIER[a.responseTime]);
  const sourceResponse = qualifiedLeadsActual * a.avgContractValue * a.closeRate * responseRatio;

  const followRatio = degradationRatio(followUpMultiplier(a.followUpTouches));
  const sourceFollowUp = qualifiedLeadsActual * a.avgContractValue * a.closeRate * followRatio;

  const revenueMonthlyTotal = sourceLeadGen + sourceResponse + sourceFollowUp;

  // --- Operations ---
  const totalAdminHoursWeek = Object.values(a.workflowHours).reduce((sum, h) => sum + h, 0);
  const totalAdminHoursMonth = totalAdminHoursWeek * WEEKS_PER_MONTH;
  const automatableHoursMonth = totalAdminHoursMonth * AUTOMATABLE_RATE;
  const capacityRecoveredRevenue = automatableHoursMonth * a.billableRate;
  const teamCapacityHoursMonth = a.teamSize * 40 * WEEKS_PER_MONTH;
  const adminPctOfCapacity = teamCapacityHoursMonth > 0 ? totalAdminHoursMonth / teamCapacityHoursMonth : 0;

  // --- Retention ---
  const annualChurnRate = (a.activeClients + a.lostClients) > 0 ? a.lostClients / (a.activeClients + a.lostClients) : 0;
  const lifespanMonths = LIFESPAN_MONTHS[a.clientLifespan];
  const clientLTV = a.avgMonthlyRevenuePerClient * lifespanMonths;
  const annualChurnRevenue = a.lostClients * a.avgMonthlyRevenuePerClient * lifespanMonths;
  const revenueSavedAt30 = annualChurnRevenue * 0.3;
  const revenueSavedAt50 = annualChurnRevenue * 0.5;
  const valueOf6MonthExtension = a.activeClients * a.avgMonthlyRevenuePerClient * 6;
  const valueOf12MonthExtension = a.activeClients * a.avgMonthlyRevenuePerClient * 12;
  const riskScore = EARLY_WARNING_RISK[a.earlyWarning] + COMMUNICATION_RISK[a.communication];
  const retentionMonthlyTotal = annualChurnRevenue / 12;

  const headlineMonthlyGap = revenueMonthlyTotal + capacityRecoveredRevenue + retentionMonthlyTotal;

  const rawPanels: { key: "revenue" | "operations" | "retention"; label: string; amount: number }[] = [
    { key: "revenue", label: "Revenue leak", amount: revenueMonthlyTotal },
    { key: "operations", label: "Operational waste", amount: capacityRecoveredRevenue },
    { key: "retention", label: "Retention loss", amount: retentionMonthlyTotal },
  ];
  const panels = rawPanels
    .sort((x, y) => y.amount - x.amount)
    .map((p) => ({ ...p, pctOfTotal: headlineMonthlyGap > 0 ? p.amount / headlineMonthlyGap : 0 }));

  return {
    currencySymbol: a.currencySymbol,
    headlineMonthlyGap,
    revenue: {
      monthlyTotal: revenueMonthlyTotal,
      sourceLeadGen,
      sourceResponse,
      sourceFollowUp,
      benchmarkLeads,
      actualLeads: a.totalLeadsPerMonth,
      qualifiedLeadsActual,
      closeRateBenchmark: CLOSE_RATE_BENCHMARK[a.businessType],
      actualRevenueFromLeads,
    },
    operations: {
      monthlyTotal: capacityRecoveredRevenue,
      totalAdminHoursMonth,
      automatableHoursMonth,
      adminPctOfCapacity,
      bestInClassPct: ADMIN_CAPACITY_BEST_IN_CLASS,
      industryAvgPct: ADMIN_CAPACITY_INDUSTRY_AVERAGE,
    },
    retention: {
      monthlyTotal: retentionMonthlyTotal,
      annualChurnRate,
      annualChurnRevenue,
      clientLTV,
      revenueSavedAt30,
      revenueSavedAt50,
      valueOf6MonthExtension,
      valueOf12MonthExtension,
      industryLifespanLow: INDUSTRY_AVG_LIFESPAN_MONTHS_LOW,
      industryLifespanHigh: INDUSTRY_AVG_LIFESPAN_MONTHS_HIGH,
      riskScore,
      riskLabel: riskLabel(riskScore),
    },
    panels,
  };
}

import type { FinancialProfile } from '../types';

export function toNumber(val: string | number | undefined): number {
  if (!val) return 0;
  return Math.max(0, Number(String(val).replace(/,/g, '')) || 0);
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return Math.round(n).toLocaleString('en-US');
}

export function formatPercent(n: number): string {
  return Math.max(0, n).toFixed(1).replace(/\.0$/, '');
}

export const ARABIC_MONTHS = [
  'يناير','فبراير','مارس','أبريل','مايو','يونيو',
  'يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر',
];

export function getGoalInfo(goal: string, otherGoal: string): { title: string; target: number } {
  const map: Record<string, { title: string; target: number }> = {
    house:      { title: 'شراء منزل',       target: 300_000 },
    car:        { title: 'شراء سيارة',       target: 80_000  },
    travel:     { title: 'سفر وترفيه',      target: 15_000  },
    investment: { title: 'استثمار',          target: 100_000 },
    education:  { title: 'تعليم',            target: 50_000  },
    emergency:  { title: 'طوارئ',            target: 30_000  },
    other:      { title: otherGoal || 'هدف آخر', target: 50_000 },
  };
  return map[goal] || { title: 'هدف مالي', target: 50_000 };
}

export function buildBalanceHistory(profile: FinancialProfile, monthCount: number) {
  const income      = toNumber(profile.monthlyIncome);
  const expenses    = toNumber(profile.monthlyExpenses);
  const commitments = toNumber(profile.monthlyCommitments);
  const remaining   = income - expenses - commitments;
  const refVal      = Math.max(income, expenses + commitments, 1000);
  const n           = Math.max(1, Math.min(monthCount, 12));
  const labels      = ARABIC_MONTHS.slice(12 - n);

  const values = labels.map((_, i) => {
    const progress = labels.length > 1 ? i / (labels.length - 1) : 1;
    const wave     = Math.sin(i * 1.35) * refVal * 0.07;
    const trend    = remaining * progress * 0.40;
    const start    = Math.max(income * 0.72, 0);
    return Math.max(Math.round(start + wave + trend), 0);
  });
  values[values.length - 1] = Math.max(remaining, 0);
  return { labels, values };
}

export function buildPredictionData(
  profile: FinancialProfile,
  months: number,
  investmentAmount: number,
  annualReturnRate = 0.06,
) {
  const income      = toNumber(profile.monthlyIncome);
  const expenses    = toNumber(profile.monthlyExpenses);
  const commitments = toNumber(profile.monthlyCommitments);
  const monthlySave = Math.max(income - expenses - commitments, 0);
  const monthlyRate = Math.pow(1 + annualReturnRate, 1 / 12) - 1;

  let balance = 0;
  const values: number[] = [];
  const labels: string[] = [];

  const startMonthIdx = new Date().getMonth();

  for (let i = 0; i < months; i++) {
    balance += monthlySave + investmentAmount;
    balance *= (1 + monthlyRate);
    values.push(Math.round(balance));
    labels.push(ARABIC_MONTHS[(startMonthIdx + i) % 12]);
  }

  return { labels, values };
}

export function computeSavingCategories(profile: FinancialProfile) {
  const income      = toNumber(profile.monthlyIncome);
  const expenses    = toNumber(profile.monthlyExpenses);
  const commitments = toNumber(profile.monthlyCommitments);
  const remaining   = Math.max(income - expenses - commitments, 0);

  const needsPct       = 50;
  const luxuryPct      = 30;
  const commitmentsPct = Math.min((commitments / (income || 1)) * 100, 100);
  const growthPct      = 20;

  const needsAmount       = income * (needsPct / 100);
  const luxuryAmount      = income * (luxuryPct / 100);
  const commitmentsAmount = commitments;
  const growthAmount      = Math.max(remaining, 0);
  const total             = needsAmount + luxuryAmount + commitmentsAmount + growthAmount;

  return {
    total,
    needsAmount, needsPercentage: total > 0 ? (needsAmount / total) * 100 : 0,
    luxuryAmount, luxuryPercentage: total > 0 ? (luxuryAmount / total) * 100 : 0,
    commitmentsAmount, commitmentsPercentage: total > 0 ? (commitmentsAmount / total) * 100 : 0,
    growthAmount, growthPercentage: total > 0 ? (growthAmount / total) * 100 : 0,
  };
}

export function getRating(savingRate: number): { label: string; cls: string } {
  if (savingRate >= 30) return { label: 'ممتاز ✨', cls: 'excellent' };
  if (savingRate >= 15) return { label: 'جيد 👍', cls: 'good' };
  return { label: 'يحتاج تحسين', cls: 'weak' };
}

/** Parse Excel data from xlsx WorkBook rows */
export function parseExcelRows(rows: Record<string, unknown>[]): {
  income: number; expenses: number; commitments: number; balance: number;
}[] {
  const keyMap: Record<string, string> = {
    'الدخل': 'income', 'income': 'income', 'Income': 'income',
    'المصروفات': 'expenses', 'expenses': 'expenses', 'Expenses': 'expenses',
    'الالتزامات': 'commitments', 'commitments': 'commitments', 'Commitments': 'commitments',
    'الرصيد': 'balance', 'balance': 'balance', 'Balance': 'balance',
  };

  return rows.map(row => {
    const out = { income: 0, expenses: 0, commitments: 0, balance: 0 };
    for (const [key, val] of Object.entries(row)) {
      const mapped = keyMap[key.trim()];
      if (mapped) (out as Record<string, number>)[mapped] = Number(val) || 0;
    }
    return out;
  });
}

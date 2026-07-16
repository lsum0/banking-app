export type Screen =
  | 'splash'
  | 'otp'
  | 'signup'
  | 'login'
  | 'financial'
  | 'dashboard'
  | 'prediction';

export interface FinancialProfile {
  customerIdentity: string;
  phone: string;
  monthlyIncome: string;
  monthlyExpenses: string;
  monthlyCommitments: string;
  goal: string;
  goalOther: string;
}

export interface ExcelRow {
  month: string;
  income: number;
  expenses: number;
  commitments: number;
  balance: number;
}

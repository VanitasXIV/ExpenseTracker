export interface Expense {
  readonly id: number;
  date: string;
  description: string;
  amount: number;
  category?: string;
}

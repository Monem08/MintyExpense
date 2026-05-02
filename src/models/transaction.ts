import { ExpenseCategory } from './category';

export interface Transaction {
  id: string;
  title: string;
  category: ExpenseCategory;
  /** Positive = income, negative = expense */
  amount: number;
  date: number; // epoch ms
  note?: string;
}

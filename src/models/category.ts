export type ExpenseCategory =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'bills'
  | 'fun'
  | 'travel'
  | 'electronics'
  | 'coffee'
  | 'income';

export interface CategoryMeta {
  label: string;
  icon: string;
}

export const CATEGORIES: Record<ExpenseCategory, CategoryMeta> = {
  food: { label: 'Food', icon: 'restaurant' },
  transport: { label: 'Transport', icon: 'directions-car' },
  shopping: { label: 'Shopping', icon: 'shopping-bag' },
  bills: { label: 'Bills', icon: 'receipt-long' },
  fun: { label: 'Fun', icon: 'theater-comedy' },
  travel: { label: 'Travel', icon: 'flight-takeoff' },
  electronics: { label: 'Electronics', icon: 'devices-other' },
  coffee: { label: 'Food & Drink', icon: 'local-cafe' },
  income: { label: 'Income', icon: 'savings' },
};

export type BillStatus = 'upcoming' | 'paid' | 'overdue' | 'scheduled' | 'priority';

export type BillIconKind =
  | 'bolt'
  | 'wifi'
  | 'apartment'
  | 'shield'
  | 'water'
  | 'phone'
  | 'creditCard'
  | 'generic';

export const BILL_ICON_MAP: Record<BillIconKind, string> = {
  bolt: 'flash-on',
  wifi: 'wifi',
  apartment: 'apartment',
  shield: 'shield',
  water: 'water-drop',
  phone: 'phone-android',
  creditCard: 'credit-card',
  generic: 'receipt-long',
};

export interface BillPayment {
  amount: number;
  date: number;
  succeeded: boolean;
}

export interface Bill {
  id: string;
  name: string;
  biller: string;
  amount: number;
  dueDate: number;
  status: BillStatus;
  iconKind: BillIconKind;
  accountLast4?: string;
  autoPay: boolean;
  billingPeriodStart?: number;
  billingPeriodEnd?: number;
  paymentHistory: BillPayment[];
}

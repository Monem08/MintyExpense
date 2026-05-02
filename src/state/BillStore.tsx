import React, { createContext, useContext, useState, useMemo } from 'react';
import { Bill, BillStatus } from '../models/bill';
import { SEED_BILLS } from '../data/seed';

interface BillState {
  bills: Bill[];
  upcoming: Bill[];
  paid: Bill[];
  overdue: Bill[];
  totalMonthly: number;
  autoPayCount: number;
  billsByStatus: (status: BillStatus) => Bill[];
}

const Ctx = createContext<BillState | null>(null);

export function BillProvider({ children }: { children: React.ReactNode }) {
  const [bills] = useState<Bill[]>(SEED_BILLS);

  const upcoming = useMemo(
    () => bills.filter((b) => b.status === 'upcoming' || b.status === 'scheduled'),
    [bills],
  );
  const paid = useMemo(() => bills.filter((b) => b.status === 'paid'), [bills]);
  const overdue = useMemo(() => bills.filter((b) => b.status === 'overdue'), [bills]);

  const totalMonthly = useMemo(() => bills.reduce((s, b) => s + b.amount, 0), [bills]);

  const autoPayCount = useMemo(() => bills.filter((b) => b.autoPay).length, [bills]);

  const billsByStatus = (status: BillStatus) => bills.filter((b) => b.status === status);

  return (
    <Ctx.Provider value={{ bills, upcoming, paid, overdue, totalMonthly, autoPayCount, billsByStatus }}>
      {children}
    </Ctx.Provider>
  );
}

export function useBills() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useBills must be inside BillProvider');
  return ctx;
}

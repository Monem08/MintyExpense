import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { Transaction } from '../models/transaction';
import { SEED_TRANSACTIONS } from '../data/seed';

interface TransactionState {
  transactions: Transaction[];
  recent: Transaction[];
  totalBalance: number;
  monthlyChangePct: number;
  weeklySpending: number[];
  add: (tx: Transaction) => void;
  remove: (id: string) => void;
  update: (tx: Transaction) => void;
}

const Ctx = createContext<TransactionState | null>(null);

export function TransactionProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTx] = useState<Transaction[]>(SEED_TRANSACTIONS);

  const add = useCallback((tx: Transaction) => {
    setTx((prev) => [tx, ...prev]);
  }, []);

  const remove = useCallback((id: string) => {
    setTx((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const update = useCallback((tx: Transaction) => {
    setTx((prev) => prev.map((t) => (t.id === tx.id ? tx : t)));
  }, []);

  const sorted = useMemo(
    () => [...transactions].sort((a, b) => b.date - a.date),
    [transactions],
  );

  const recent = useMemo(() => sorted.slice(0, 8), [sorted]);

  const totalBalance = useMemo(
    () => transactions.reduce((s, t) => s + t.amount, 0),
    [transactions],
  );

  const monthlyChangePct = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const startOfPrev = new Date(now.getFullYear(), now.getMonth() - 1, 1).getTime();

    const thisMonth = transactions
      .filter((t) => t.date >= startOfMonth && t.amount < 0)
      .reduce((s, t) => s + Math.abs(t.amount), 0);
    const prevMonth = transactions
      .filter((t) => t.date >= startOfPrev && t.date < startOfMonth && t.amount < 0)
      .reduce((s, t) => s + Math.abs(t.amount), 0);

    if (prevMonth === 0) return 0;
    return ((thisMonth - prevMonth) / prevMonth) * 100;
  }, [transactions]);

  const weeklySpending = useMemo(() => {
    const now = Date.now();
    const day = 86_400_000;
    const result: number[] = [];
    for (let i = 6; i >= 0; i--) {
      const start = now - (i + 1) * day;
      const end = now - i * day;
      const total = transactions
        .filter((t) => t.date >= start && t.date < end && t.amount < 0)
        .reduce((s, t) => s + Math.abs(t.amount), 0);
      result.push(total);
    }
    return result;
  }, [transactions]);

  const value: TransactionState = {
    transactions: sorted,
    recent,
    totalBalance,
    monthlyChangePct,
    weeklySpending,
    add,
    remove,
    update,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTransactions() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useTransactions must be inside TransactionProvider');
  return ctx;
}

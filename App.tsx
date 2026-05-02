import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { TransactionProvider } from './src/state/TransactionStore';
import { BillProvider } from './src/state/BillStore';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <TransactionProvider>
      <BillProvider>
        <StatusBar style="light" />
        <AppNavigator />
      </BillProvider>
    </TransactionProvider>
  );
}

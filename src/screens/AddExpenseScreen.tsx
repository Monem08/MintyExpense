import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../theme/colors';
import { useTransactions } from '../state/TransactionStore';
import { ExpenseCategory, CATEGORIES } from '../models/category';
import { Transaction } from '../models/transaction';
import CategoryChip from '../widgets/CategoryChip';

const ALL_CATEGORIES = Object.keys(CATEGORIES) as ExpenseCategory[];

export default function AddExpenseScreen() {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { add, update } = useTransactions();

  const initial: Transaction | undefined = route.params?.transaction;
  const isEditing = !!initial;

  const [amount, setAmount] = useState(initial ? Math.abs(initial.amount).toFixed(2) : '');
  const [category, setCategory] = useState<ExpenseCategory>(initial?.category ?? 'food');
  const [note, setNote] = useState(initial?.note ?? '');
  const [isIncome, setIsIncome] = useState(initial ? initial.amount > 0 : false);

  const save = () => {
    const num = parseFloat(amount);
    if (isNaN(num) || num <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount.');
      return;
    }

    const tx: Transaction = {
      id: initial?.id ?? `t_${Date.now()}`,
      title: isIncome ? (note || 'Income') : (note || CATEGORIES[category].label),
      category: isIncome ? 'income' : category,
      amount: isIncome ? num : -num,
      date: initial?.date ?? Date.now(),
      note: note || undefined,
    };

    if (isEditing) {
      update(tx);
    } else {
      add(tx);
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={24} color={Colors.onCarbon} />
        </TouchableOpacity>
        <Text style={styles.brand}>MintyExpense</Text>
        <TouchableOpacity>
          <MaterialIcons name="notifications-none" size={24} color={Colors.onCarbon} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Text style={styles.amountLabel}>AMOUNT {isIncome ? 'RECEIVED' : 'SPENT'}</Text>
        <View style={styles.amountRow}>
          <Text style={styles.dollar}>$</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={Colors.mint + '55'}
          />
        </View>
        <View style={styles.divider} />

        {/* Income toggle */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, !isIncome && styles.toggleActive]}
            onPress={() => setIsIncome(false)}
          >
            <Text style={[styles.toggleText, !isIncome && styles.toggleTextActive]}>Expense</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, isIncome && styles.toggleActiveIncome]}
            onPress={() => setIsIncome(true)}
          >
            <Text style={[styles.toggleText, isIncome && styles.toggleTextActive]}>Income</Text>
          </TouchableOpacity>
        </View>

        {!isIncome && (
          <>
            <View style={{ height: 24 }} />
            <Text style={styles.sectionLabel}>CATEGORY</Text>
            <View style={{ height: 12 }} />
            <View style={styles.catGrid}>
              {ALL_CATEGORIES.filter((c) => c !== 'income').map((c) => (
                <View key={c} style={styles.catItem}>
                  <CategoryChip
                    category={c}
                    selected={c === category}
                    onPress={() => setCategory(c)}
                  />
                </View>
              ))}
            </View>
          </>
        )}

        <View style={{ height: 24 }} />
        <Text style={styles.sectionLabel}>NOTE</Text>
        <View style={{ height: 8 }} />
        <TextInput
          style={styles.noteInput}
          value={note}
          onChangeText={setNote}
          placeholder="Add a note..."
          placeholderTextColor={Colors.hint}
          multiline
        />

        <View style={{ height: 32 }} />
        <TouchableOpacity style={styles.saveBtn} onPress={save} activeOpacity={0.8}>
          <Text style={styles.saveBtnText}>{isEditing ? 'Update' : 'Add'} Transaction</Text>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.carbon },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 8,
  },
  brand: { color: Colors.mint, fontSize: 20, fontWeight: '700' },
  body: { paddingHorizontal: 20, paddingTop: 20, alignItems: 'center' },
  amountLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.3,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 14,
  },
  dollar: { color: Colors.mint, fontSize: 28, fontWeight: '700' },
  amountInput: {
    color: Colors.mint,
    fontSize: 44,
    fontWeight: '700',
    marginLeft: 8,
    minWidth: 120,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.outline,
    width: '60%',
    marginTop: 8,
  },
  toggleRow: {
    flexDirection: 'row',
    marginTop: 20,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.outline,
  },
  toggleBtn: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    backgroundColor: Colors.surface,
  },
  toggleActive: { backgroundColor: Colors.negative },
  toggleActiveIncome: { backgroundColor: Colors.positive },
  toggleText: { color: Colors.onCarbon, fontSize: 14, fontWeight: '600' },
  toggleTextActive: { color: Colors.onMint },
  sectionLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.3,
    alignSelf: 'flex-start',
  },
  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'flex-start',
    width: '100%',
  },
  catItem: {
    width: '22%',
    minWidth: 72,
  },
  noteInput: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.outline,
    color: Colors.onCarbon,
    padding: 16,
    fontSize: 14,
    minHeight: 80,
    textAlignVertical: 'top',
    width: '100%',
  },
  saveBtn: {
    backgroundColor: Colors.mint,
    borderRadius: 14,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  saveBtnText: {
    color: Colors.onMint,
    fontSize: 15,
    fontWeight: '700',
  },
});

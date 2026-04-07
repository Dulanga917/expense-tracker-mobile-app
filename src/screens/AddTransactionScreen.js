import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CATEGORIES = [
  { id: 'food', label: 'Food', icon: '🍚' },
  { id: 'transport', label: 'Transport', icon: '🚌' },
  { id: 'education', label: 'Education', icon: '📚' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️' },
  { id: 'health', label: 'Health', icon: '💊' },
  { id: 'utilities', label: 'Utilities', icon: '💡' },
  { id: 'salary', label: 'Salary', icon: '💼' },
  { id: 'freelance', label: 'Freelance', icon: '💻' },
  { id: 'other', label: 'Other', icon: '📦' },
];

const STORAGE_KEY = '@expense_tracker_transactions';

export default function AddTransactionScreen({ navigation }) {
  const [type, setType] = useState('expense'); // 'expense' | 'income'
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(null);
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      Alert.alert('Invalid amount', 'Please enter a valid amount.');
      return;
    }
    if (!category) {
      Alert.alert('No category', 'Please select a category.');
      return;
    }

    setSaving(true);
    try {
      const existing = await AsyncStorage.getItem(STORAGE_KEY);
      const transactions = existing ? JSON.parse(existing) : [];

      const newTransaction = {
        id: Date.now().toString(),
        type,
        amount: parseFloat(amount),
        category,
        note: note.trim(),
        date,
        createdAt: new Date().toISOString(),
      };

      transactions.unshift(newTransaction); // newest first
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));

      Alert.alert('Saved!', 'Transaction added successfully.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      Alert.alert('Error', 'Could not save transaction. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const selectedCat = CATEGORIES.find(c => c.id === category);

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Transaction</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Income / Expense toggle */}
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleBtn, type === 'expense' && styles.toggleExpenseActive]}
          onPress={() => setType('expense')}
        >
          <Text style={[styles.toggleText, type === 'expense' && styles.toggleTextActive]}>
            Expense
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleBtn, type === 'income' && styles.toggleIncomeActive]}
          onPress={() => setType('income')}
        >
          <Text style={[styles.toggleText, type === 'income' && styles.toggleTextActive]}>
            Income
          </Text>
        </TouchableOpacity>
      </View>

      {/* Amount input */}
      <View style={styles.amountContainer}>
        <Text style={styles.currencyLabel}>LKR</Text>
        <TextInput
          style={styles.amountInput}
          placeholder="0.00"
          placeholderTextColor="#B4B2A9"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />
      </View>

      {/* Category picker */}
      <Text style={styles.sectionLabel}>Category</Text>
      <View style={styles.categoryGrid}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.categoryItem,
              category === cat.id && styles.categoryItemSelected,
            ]}
            onPress={() => setCategory(cat.id)}
          >
            <Text style={styles.categoryIcon}>{cat.icon}</Text>
            <Text
              style={[
                styles.categoryLabel,
                category === cat.id && styles.categoryLabelSelected,
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Date input */}
      <Text style={styles.sectionLabel}>Date</Text>
      <TextInput
        style={styles.input}
        value={date}
        onChangeText={setDate}
        placeholder="YYYY-MM-DD"
        placeholderTextColor="#B4B2A9"
      />

      {/* Note input */}
      <Text style={styles.sectionLabel}>Note (optional)</Text>
      <TextInput
        style={[styles.input, styles.noteInput]}
        value={note}
        onChangeText={setNote}
        placeholder="Add a note..."
        placeholderTextColor="#B4B2A9"
        multiline
        numberOfLines={3}
      />

      {/* Summary preview */}
      {amount !== '' && category && (
        <View style={[
          styles.preview,
          type === 'income' ? styles.previewIncome : styles.previewExpense,
        ]}>
          <Text style={styles.previewText}>
            {type === 'income' ? '+ ' : '- '}LKR {parseFloat(amount || 0).toLocaleString()}
            {'  '}·{'  '}
            {selectedCat?.icon} {selectedCat?.label}
            {note ? `  ·  ${note}` : ''}
          </Text>
        </View>
      )}

      {/* Save button */}
      <TouchableOpacity
        style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
        onPress={handleSave}
        disabled={saving}
      >
        <Text style={styles.saveBtnText}>
          {saving ? 'Saving...' : 'Save Transaction'}
        </Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F5',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 56 : 24,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0DED5',
  },
  backBtn: { width: 60 },
  backText: { fontSize: 14, color: '#1D9E75' },
  headerTitle: { fontSize: 16, fontWeight: '500', color: '#2C2C2A' },

  // Toggle
  toggleRow: {
    flexDirection: 'row',
    margin: 16,
    backgroundColor: '#EFEFEB',
    borderRadius: 10,
    padding: 4,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  toggleExpenseActive: { backgroundColor: '#A32D2D' },
  toggleIncomeActive: { backgroundColor: '#0F6E56' },
  toggleText: { fontSize: 14, fontWeight: '500', color: '#888780' },
  toggleTextActive: { color: '#fff' },

  // Amount
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#E0DED5',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  currencyLabel: {
    fontSize: 18,
    fontWeight: '500',
    color: '#888780',
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: '500',
    color: '#2C2C2A',
    paddingVertical: 16,
  },

  // Section label
  sectionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#888780',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 10,
  },

  // Category grid
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 8,
  },
  categoryItem: {
    width: '30%',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 0.5,
    borderColor: '#E0DED5',
  },
  categoryItemSelected: {
    borderColor: '#1D9E75',
    borderWidth: 1.5,
    backgroundColor: '#E1F5EE',
  },
  categoryIcon: { fontSize: 22, marginBottom: 4 },
  categoryLabel: { fontSize: 11, color: '#5F5E5A' },
  categoryLabelSelected: { color: '#085041', fontWeight: '500' },

  // Generic input
  input: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#E0DED5',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: '#2C2C2A',
  },
  noteInput: {
    height: 80,
    textAlignVertical: 'top',
  },

  // Preview
  preview: {
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 10,
    padding: 14,
  },
  previewExpense: { backgroundColor: '#FCEBEB' },
  previewIncome: { backgroundColor: '#E1F5EE' },
  previewText: { fontSize: 14, color: '#2C2C2A' },

  // Save button
  saveBtn: {
    backgroundColor: '#1D9E75',
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveBtnDisabled: { backgroundColor: '#9FE1CB' },
  saveBtnText: { fontSize: 16, fontWeight: '500', color: '#fff' },
});
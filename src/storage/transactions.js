import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@transactions';

export const saveTransaction = async (transaction) => {
  try {
    const existing = await getTransactions();
    const updated = [...existing, transaction];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save transaction', error);
  }
};

export const getTransactions = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to fetch transactions', error);
    return [];
  }
};

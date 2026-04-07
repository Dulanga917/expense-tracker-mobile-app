import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SummaryCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Total Balance</Text>
      <Text style={styles.balance}>$0.00</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, backgroundColor: '#007AFF', borderRadius: 10, margin: 10 },
  label: { color: 'white', fontSize: 16 },
  balance: { color: 'white', fontSize: 28, fontWeight: 'bold', marginTop: 5 }
});

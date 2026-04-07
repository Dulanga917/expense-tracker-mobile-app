import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TransactionItem() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transaction Name</Text>
      <Text style={styles.amount}>$0.00</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, borderBottomWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 16 },
  amount: { fontSize: 16, fontWeight: 'bold' }
});

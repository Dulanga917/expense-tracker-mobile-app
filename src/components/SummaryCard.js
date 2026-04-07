import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SummaryCard = ({ title, amount }) => {
  return (
    <View style={styles.card}>
      <Text>{title}</Text>
      <Text>{amount}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { padding: 20, backgroundColor: '#eee', borderRadius: 8, margin: 10 }
});

export default SummaryCard;

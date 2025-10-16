import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { FlashList } from '@shopify/flash-list';

export default function OrdersScreen() {
  const orders = useSelector((s: RootState) => s.orders.orders);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Orders</Text>
      <FlashList
        data={orders}
        keyExtractor={(o) => o.id}
        estimatedItemSize={80}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={{ flex: 1 }}>{item.id}</Text>
            <Text>${item.total.toFixed(2)}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No orders yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  row: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
    gap: 8,
    alignItems: 'center',
  },
});

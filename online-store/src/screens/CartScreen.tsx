import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useNavigation } from '@react-navigation/native';

export default function CartScreen() {
  const navigation = useNavigation<any>();
  const items = useSelector((s: RootState) => s.cart.items);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cart</Text>
      <FlashList
        data={items}
        keyExtractor={(item) => item.product.id}
        estimatedItemSize={80}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={{ flex: 1 }}>{item.product.name}</Text>
            <Text style={{ width: 80, textAlign: 'right' }}>x{item.quantity}</Text>
            <Text style={{ width: 100, textAlign: 'right' }}>${(item.product.price * item.quantity).toFixed(2)}</Text>
          </View>
        )}
      />
      <View style={styles.footer}>
        <Text style={styles.total}>Total: ${subtotal.toFixed(2)}</Text>
        <TouchableOpacity style={styles.checkout} onPress={() => navigation.navigate('Checkout')}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>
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
  footer: { paddingTop: 12 },
  total: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  checkout: { backgroundColor: '#111', borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

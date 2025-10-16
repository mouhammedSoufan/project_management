import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { Address } from '../types/common';
import { createOrder } from '../services/mockApi';
import { addOrder } from '../store/slices/ordersSlice';
import { clearCart } from '../store/slices/cartSlice';

export default function CheckoutScreen() {
  const items = useSelector((s: RootState) => s.cart.items);
  const dispatch = useDispatch();
  const [address, setAddress] = useState<Address>({
    fullName: '',
    line1: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.07;
  const total = subtotal + shipping + tax;

  async function placeOrder() {
    if (!address.fullName || !address.line1 || !address.city || !address.postalCode || !address.country) {
      Alert.alert('Missing address', 'Please fill all required fields.');
      return;
    }
    const order = await createOrder({
      items,
      subtotal,
      shipping,
      tax,
      total,
      shippingAddress: address,
    });
    dispatch(addOrder(order));
    dispatch(clearCart());
    Alert.alert('Order placed', `Order ${order.id} created!`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      {(['fullName', 'line1', 'city', 'postalCode', 'country'] as const).map((key) => (
        <TextInput
          key={key}
          style={styles.input}
          placeholder={key}
          value={address[key] as string}
          onChangeText={(text) => setAddress((a) => ({ ...a, [key]: text }))}
        />
      ))}
      <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
      <TouchableOpacity style={styles.place} onPress={placeOrder}>
        <Text style={styles.placeText}>Place Order</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  total: { fontSize: 18, fontWeight: '700', marginTop: 8, marginBottom: 12 },
  place: { backgroundColor: '#111', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  placeText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { fetchProductById } from '../services/mockApi';
import { Product } from '../types/product';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';

export default function ProductDetailsScreen() {
  const route = useRoute<RouteProp<Record<string, { id: string }>, string>>();
  const [product, setProduct] = useState<Product | undefined>();
  const dispatch = useDispatch();

  useEffect(() => {
    const id = (route.params as any)?.id as string;
    void fetchProductById(id).then(setProduct);
  }, [route.params]);

  if (!product) {
    return (
      <View style={styles.container}><Text>Loading...</Text></View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.imageUrl }} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      <Text style={styles.desc}>{product.description}</Text>
      <TouchableOpacity style={styles.cta} onPress={() => dispatch(addToCart({ product }))}>
        <Text style={styles.ctaText}>Add to cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 16, backgroundColor: '#fff' },
  image: { width: '100%', height: 340, borderRadius: 12, marginBottom: 16 },
  name: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  price: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  desc: { fontSize: 16, color: '#444', lineHeight: 22, marginBottom: 16 },
  cta: { backgroundColor: '#111', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

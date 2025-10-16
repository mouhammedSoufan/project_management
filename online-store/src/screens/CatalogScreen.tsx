import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import { fetchProducts, fetchCategories, ProductQuery } from '../services/mockApi';
import { Product } from '../types/product';
import ProductCard from '../ui/ProductCard';

export default function CatalogScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load(query: ProductQuery = {}) {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProducts(query);
      setProducts(data);
    } catch (e: any) {
      setError(e?.message ?? 'Error fetching products');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shop</Text>
      <TextInput
        style={styles.search}
        placeholder="Search"
        value={q}
        onChangeText={setQ}
        onSubmitEditing={() => load({ search: q })}
        returnKeyType="search"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlashList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        estimatedItemSize={140}
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshing={loading}
        onRefresh={() => load({ search: q })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 8 },
  search: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  error: { color: 'red', marginBottom: 8 },
});

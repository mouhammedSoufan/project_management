import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { FlashList } from '@shopify/flash-list';
import { useMemo } from 'react';
import { fetchProducts } from '../services/mockApi';
import ProductCard from '../ui/ProductCard';

export default function WishlistScreen() {
  const wishlist = useSelector((s: RootState) => s.wishlist.productIds);
  const [allProducts, setAllProducts] = React.useState([]);

  React.useEffect(() => {
    void fetchProducts().then(setAllProducts);
  }, []);

  const items = useMemo(
    () => allProducts.filter((p: any) => wishlist.includes(p.id)),
    [wishlist, allProducts]
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wishlist</Text>
      <FlashList
        data={items as any}
        keyExtractor={(item: any) => item.id}
        estimatedItemSize={120}
        renderItem={({ item }: any) => <ProductCard product={item} />}
        ListEmptyComponent={<Text>No favorites yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
});

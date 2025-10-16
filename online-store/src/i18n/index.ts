import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      appTitle: 'Online Store',
      searchPlaceholder: 'Search products',
      addToCart: 'Add to Cart',
      buyNow: 'Buy Now',
      cart: 'Cart',
      checkout: 'Checkout',
      total: 'Total',
      placeOrder: 'Place Order',
      orders: 'Orders',
      profile: 'Profile',
      wishlist: 'Wishlist',
    },
  },
  es: {
    translation: {
      appTitle: 'Tienda en Línea',
      searchPlaceholder: 'Buscar productos',
      addToCart: 'Añadir al carrito',
      buyNow: 'Comprar ahora',
      cart: 'Carrito',
      checkout: 'Pagar',
      total: 'Total',
      placeOrder: 'Realizar pedido',
      orders: 'Pedidos',
      profile: 'Perfil',
      wishlist: 'Favoritos',
    },
  },
} as const;

void i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources,
    lng: Localization.getLocales()[0]?.languageCode ?? 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;

import { Address } from './common';
import { CartItem } from './cart';

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  createdAt: string; // ISO
  status: 'processing' | 'completed' | 'cancelled';
  shippingAddress: Address;
}

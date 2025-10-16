import { Product } from './product';

export interface CartItem {
  product: Product; // snapshot to ensure price consistency at checkout
  quantity: number; // must be >= 1
}

export interface CartState {
  items: CartItem[];
}

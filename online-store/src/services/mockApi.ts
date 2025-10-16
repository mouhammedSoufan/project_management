import { Product, Category } from '../types/product';
import { Order } from '../types/order';

const categories: Category[] = [
  { id: 'all', name: 'All' },
  { id: 'clothing', name: 'Clothing' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'home', name: 'Home' },
];

const products: Product[] = [
  {
    id: 'p1',
    name: 'Classic T-Shirt',
    description: '100% cotton, unisex fit',
    price: 24.99,
    imageUrl: 'https://picsum.photos/id/0/600/600',
    category: 'clothing',
    rating: 4.4,
    stock: 32,
  },
  {
    id: 'p2',
    name: 'Noise-Cancelling Headphones',
    description: 'Immersive sound with ANC',
    price: 199.0,
    imageUrl: 'https://picsum.photos/id/29/600/600',
    category: 'electronics',
    rating: 4.7,
    stock: 12,
  },
  {
    id: 'p3',
    name: 'Ceramic Mug',
    description: 'Dishwasher safe, 350ml',
    price: 12.5,
    imageUrl: 'https://picsum.photos/id/1062/600/600',
    category: 'home',
    rating: 4.2,
    stock: 58,
  },
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchCategories(): Promise<Category[]> {
  await delay(300);
  return categories;
}

export interface ProductQuery {
  search?: string;
  categoryId?: string;
  sort?: 'price-asc' | 'price-desc' | 'rating-desc';
}

export async function fetchProducts(query: ProductQuery = {}): Promise<Product[]> {
  await delay(400);
  let result = [...products];
  if (query.categoryId && query.categoryId !== 'all') {
    result = result.filter((p) => p.category === query.categoryId);
  }
  if (query.search) {
    const q = query.search.toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }
  if (query.sort === 'price-asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (query.sort === 'price-desc') {
    result.sort((a, b) => b.price - a.price);
  } else if (query.sort === 'rating-desc') {
    result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }
  return result;
}

export async function fetchProductById(id: string): Promise<Product | undefined> {
  await delay(200);
  return products.find((p) => p.id === id);
}

export async function createOrder(order: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order> {
  await delay(600);
  return {
    ...order,
    id: `ord_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    status: 'processing',
  };
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in minor units? We store as number in major currency units
  imageUrl: string;
  category: string;
  rating?: number; // 0-5
  stock?: number;
}

export interface Category {
  id: string;
  name: string;
}

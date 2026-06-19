export const TABLES = {
  products: "app_b9ec45_products",
  recipes: "app_b9ec45_recipes",
  orders: "app_b9ec45_orders",
  order_items: "app_b9ec45_order_items",
} as const;

export type Product = {
  id: string;
  created_at: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
  benefits: string[];
  ingredients: string[];
  is_featured: boolean;
};

export type Recipe = {
  id: string;
  created_at: string;
  title: string;
  slug: string;
  description: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  difficulty: string;
  image_url: string;
  ingredients: string[];
  steps: string[];
  product_ids: string[];
};

export type Order = {
  id: string;
  created_at: string;
  status: string;
  total: number;
  customer_email: string;
  customer_name: string;
  shipping_address: string;
};

export type OrderItem = {
  id: string;
  created_at: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
};

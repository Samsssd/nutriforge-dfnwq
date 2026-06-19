CREATE TABLE IF NOT EXISTS public.app_b9ec45_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  slug text NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL,
  stock integer NOT NULL DEFAULT 0,
  image_url text,
  benefits text[] NOT NULL,
  ingredients text[] NOT NULL,
  is_featured boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS public.app_b9ec45_recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  title text NOT NULL,
  slug text NOT NULL,
  description text NOT NULL,
  prep_time integer NOT NULL DEFAULT 0,
  cook_time integer NOT NULL DEFAULT 0,
  servings integer NOT NULL DEFAULT 1,
  difficulty text NOT NULL,
  image_url text,
  ingredients text[] NOT NULL,
  steps text[] NOT NULL,
  product_ids uuid[] NOT NULL
);

CREATE TABLE IF NOT EXISTS public.app_b9ec45_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'pending',
  total numeric(10,2) NOT NULL,
  customer_email text NOT NULL,
  customer_name text NOT NULL,
  shipping_address text NOT NULL
);

CREATE TABLE IF NOT EXISTS public.app_b9ec45_order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  order_id uuid REFERENCES public.app_b9ec45_orders(id) NOT NULL,
  product_id uuid REFERENCES public.app_b9ec45_products(id) NOT NULL,
  quantity integer NOT NULL,
  price numeric(10,2) NOT NULL
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_b9ec45_products TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_b9ec45_recipes TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_b9ec45_orders TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_b9ec45_order_items TO anon, authenticated;

ALTER TABLE public.app_b9ec45_products ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.app_b9ec45_recipes ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.app_b9ec45_orders ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.app_b9ec45_order_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS app_b9ec45_products_all ON public.app_b9ec45_products;
CREATE POLICY app_b9ec45_products_all ON public.app_b9ec45_products
  FOR ALL TO anon, authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS app_b9ec45_recipes_all ON public.app_b9ec45_recipes;
CREATE POLICY app_b9ec45_recipes_all ON public.app_b9ec45_recipes
  FOR ALL TO anon, authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS app_b9ec45_orders_all ON public.app_b9ec45_orders;
CREATE POLICY app_b9ec45_orders_all ON public.app_b9ec45_orders
  FOR ALL TO anon, authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS app_b9ec45_order_items_all ON public.app_b9ec45_order_items;
CREATE POLICY app_b9ec45_order_items_all ON public.app_b9ec45_order_items
  FOR ALL TO anon, authenticated
  USING (true) WITH CHECK (true);

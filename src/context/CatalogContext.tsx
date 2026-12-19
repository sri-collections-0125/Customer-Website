import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { fetchCategories, fetchProducts } from '../services/catalog';
import type { CategoryInfo, Product } from '../types/product';

interface CatalogContextValue {
  categories: CategoryInfo[];
  products: Product[];
  source: 'supabase' | 'local';
  getCategoryBySlug: (slug: string | undefined) => CategoryInfo | undefined;
  getCategoryName: (slug: string) => string;
}

const CatalogContext = createContext<CatalogContextValue>({
  categories: CATEGORIES,
  products: PRODUCTS,
  source: 'local',
  getCategoryBySlug: (slug) => CATEGORIES.find((c) => c.slug === slug),
  getCategoryName: (slug) => CATEGORIES.find((c) => c.slug === slug)?.name ?? slug,
});

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<CategoryInfo[]>(CATEGORIES);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [source, setSource] = useState<'supabase' | 'local'>('local');

  useEffect(() => {
    let active = true;

    Promise.all([fetchCategories(), fetchProducts()]).then(([catRes, prodRes]) => {
      if (!active) return;
      setCategories(catRes.data);
      setProducts(prodRes.data);
      setSource(
        catRes.source === 'supabase' || prodRes.source === 'supabase'
          ? 'supabase'
          : 'local'
      );
    });

    return () => {
      active = false;
    };
  }, []);

  const value: CatalogContextValue = {
    categories,
    products,
    source,
    getCategoryBySlug: (slug) => categories.find((c) => c.slug === slug),
    getCategoryName: (slug) => categories.find((c) => c.slug === slug)?.name ?? slug,
  };

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalogContext() {
  return useContext(CatalogContext);
}


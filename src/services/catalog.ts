import { supabase } from '../lib/supabase';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import type {
  AvailabilityStatus,
  CategoryInfo,
  CategorySlug,
  Product,
  ProductSpecification,
} from '../types/product';

interface DbCategoryRow {
  slug: string;
  name: string;
  short_name: string;
  subtitle: string;
  description: string;
  image: string;
  banner_image: string;
  sort_order: number | null;
}

interface DbProductRow {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  discount_price: number | null;
  color: string;
  color_hex: string;
  fabric: string;
  description: string;
  date_added: string;
  availability: string;
  popularity: number;
  is_new_arrival: boolean;
  is_featured: boolean;
  specifications: ProductSpecification[] | null;
}

function mapCategoryRow(row: DbCategoryRow): CategoryInfo {
  return {
    slug: row.slug as CategorySlug,
    name: row.name,
    shortName: row.short_name,
    subtitle: row.subtitle,
    description: row.description,
    image: row.image,
    bannerImage: row.banner_image,
  };
}

function mapProductRow(row: DbProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    category: row.category as CategorySlug,
    image: row.image,
    price: row.price,
    discountPrice: row.discount_price ?? undefined,
    color: row.color,
    colorHex: row.color_hex,
    fabric: row.fabric,
    description: row.description,
    dateAdded: row.date_added,
    availability: row.availability as AvailabilityStatus,
    popularity: row.popularity,
    isNewArrival: row.is_new_arrival,
    isFeatured: row.is_featured,
    specifications: Array.isArray(row.specifications) ? row.specifications : [],
  };
}

export async function fetchCategories(): Promise<{
  data: CategoryInfo[];
  source: 'supabase' | 'local';
}> {
  if (!supabase) {
    return { data: CATEGORIES, source: 'local' };
  }

  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return { data: CATEGORIES, source: 'local' };
    }

    return {
      data: (data as DbCategoryRow[]).map(mapCategoryRow),
      source: 'supabase',
    };
  } catch {
    return { data: CATEGORIES, source: 'local' };
  }
}

export async function fetchProducts(): Promise<{
  data: Product[];
  source: 'supabase' | 'local';
}> {
  if (!supabase) {
    return { data: PRODUCTS, source: 'local' };
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('date_added', { ascending: false });

    if (error || !data || data.length === 0) {
      return { data: PRODUCTS, source: 'local' };
    }

    return {
      data: (data as DbProductRow[]).map(mapProductRow),
      source: 'supabase',
    };
  } catch {
    return { data: PRODUCTS, source: 'local' };
  }
}


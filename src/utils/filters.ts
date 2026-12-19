import type { AvailabilityStatus, FilterState, Product, SortOption } from '../types/product';
import { getDiscountPercent, getEffectivePrice } from './format';

export const DEFAULT_FILTERS: FilterState = {
  minPrice: null,
  maxPrice: null,
  colors: [],
  fabrics: [],
  availability: [],
  discountMin: 'all',
};

export interface ColorOption {
  name: string;
  hex: string;
}

export function getAvailableColors(products: Product[]): ColorOption[] {
  const map = new Map<string, string>();
  for (const p of products) {
    if (!map.has(p.color)) {
      map.set(p.color, p.colorHex);
    }
  }
  return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
}

export function getAvailableFabrics(products: Product[]): string[] {
  return Array.from(new Set(products.map((p) => p.fabric))).sort((a, b) =>
    a.localeCompare(b)
  );
}

export function getAvailableStatuses(products: Product[]): AvailabilityStatus[] {
  const order: AvailabilityStatus[] = ['In Stock', 'Limited Stock', 'Made to Order'];
  const present = new Set(products.map((p) => p.availability));
  return order.filter((s) => present.has(s));
}

export function getPriceBounds(products: Product[]): { min: number; max: number } {
  if (products.length === 0) return { min: 0, max: 20000 };
  const prices = products.map((p) => getEffectivePrice(p));
  return {
    min: Math.floor(Math.min(...prices) / 500) * 500,
    max: Math.ceil(Math.max(...prices) / 500) * 500,
  };
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.minPrice !== null) count += 1;
  if (filters.maxPrice !== null) count += 1;
  count += filters.colors.length;
  count += filters.fabrics.length;
  count += filters.availability.length;
  if (filters.discountMin !== 'all') count += 1;
  return count;
}

export function filterAndSortProducts(
  products: Product[],
  filters: FilterState,
  sortBy: SortOption
): Product[] {
  const filtered = products.filter((product) => {
    const effectivePrice = getEffectivePrice(product);
    if (filters.minPrice !== null && effectivePrice < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== null && effectivePrice > filters.maxPrice) {
      return false;
    }
    if (filters.colors.length > 0 && !filters.colors.includes(product.color)) {
      return false;
    }
    if (filters.fabrics.length > 0 && !filters.fabrics.includes(product.fabric)) {
      return false;
    }
    if (
      filters.availability.length > 0 &&
      !filters.availability.includes(product.availability)
    ) {
      return false;
    }
    if (filters.discountMin !== 'all') {
      const minDiscount = Number(filters.discountMin);
      if (getDiscountPercent(product) < minDiscount) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return getEffectivePrice(a) - getEffectivePrice(b);
      case 'price-desc':
        return getEffectivePrice(b) - getEffectivePrice(a);
      case 'popularity':
        return b.popularity - a.popularity;
      case 'newest':
      default:
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    }
  });
}


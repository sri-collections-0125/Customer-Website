export type CategorySlug =
  | 'sarees'
  | 'half-sarees'
  | 'dresses'
  | 'imitation-jewellery';

export type AvailabilityStatus = 'In Stock' | 'Limited Stock' | 'Made to Order';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  image: string;
  price: number;
  discountPrice?: number;
  color: string;
  colorHex: string;
  fabric: string;
  description: string;
  dateAdded: string; // ISO date YYYY-MM-DD
  availability: AvailabilityStatus;
  popularity: number; // 1–100 score for sorting
  isNewArrival?: boolean;
  isFeatured?: boolean;
  specifications: ProductSpecification[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  image: string;
  bannerImage: string;
}

export type SortOption =
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'popularity';

export type DiscountRangeOption = 'all' | '10' | '15' | '20';

export interface FilterState {
  minPrice: number | null;
  maxPrice: number | null;
  colors: string[];
  fabrics: string[];
  availability: AvailabilityStatus[];
  discountMin: DiscountRangeOption;
}


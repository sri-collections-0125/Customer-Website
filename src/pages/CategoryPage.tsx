import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowUpDown,
  ChevronRight,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useCatalogContext } from '../context/CatalogContext';
import type { FilterState, SortOption } from '../types/product';
import {
  countActiveFilters,
  DEFAULT_FILTERS,
  filterAndSortProducts,
  getAvailableColors,
  getAvailableFabrics,
  getAvailableStatuses,
  getPriceBounds,
} from '../utils/filters';
import { ProductCard } from '../components/ProductCard';
import { FilterPanel } from '../components/FilterPanel';
import { MobileFilterSheet } from '../components/MobileFilterSheet';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, getCategoryBySlug } = useCatalogContext();
  const category = getCategoryBySlug(slug);

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setFilters(DEFAULT_FILTERS);
    setSortBy('newest');
    setMobileFilterOpen(false);
  }, [slug]);

  const categoryProducts = useMemo(
    () => products.filter((p) => p.category === slug),
    [products, slug]
  );

  const colors = useMemo(
    () => getAvailableColors(categoryProducts),
    [categoryProducts]
  );
  const fabrics = useMemo(
    () => getAvailableFabrics(categoryProducts),
    [categoryProducts]
  );
  const statuses = useMemo(
    () => getAvailableStatuses(categoryProducts),
    [categoryProducts]
  );
  const priceBounds = useMemo(
    () => getPriceBounds(categoryProducts),
    [categoryProducts]
  );

  const displayedProducts = useMemo(
    () => filterAndSortProducts(categoryProducts, filters, sortBy),
    [categoryProducts, filters, sortBy]
  );

  const activeFilterCount = countActiveFilters(filters);

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-4xl font-bold text-[#2C332B]">
          Category Not Found
        </h1>
        <p className="mt-3 text-sm text-[#566054]">
          We couldn&apos;t find that collection. Explore our available
          categories from the homepage.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center rounded-full bg-[#71816D] px-6 py-3 text-sm font-semibold text-[#FAEDCD]"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAEDCD] pb-16">
      {/* Category Hero Banner */}
      <section className="relative overflow-hidden bg-[#2C332B]">
        <div className="relative h-56 sm:h-64 lg:h-72">
          <img
            src={category.bannerImage}
            alt={category.name}
            className="h-full w-full object-cover object-top opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C332B]/90 via-[#2C332B]/55 to-[#2C332B]/30" />

          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-2 flex items-center gap-1.5 text-xs text-[#D8E2DC]"
            >
              <Link to="/" className="hover:text-[#FAEDCD]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#FAEDCD]">{category.name}</span>
            </nav>

            <h1 className="font-serif text-3xl font-bold text-[#FAEDCD] sm:text-5xl">
              {category.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#FAEDCD]/90 sm:text-base">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {/* Top Controls Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#71816D]/20 bg-[#D8E2DC]/60 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <p className="text-sm font-medium text-[#2C332B]">
              <span className="font-bold">{displayedProducts.length}</span>{' '}
              {displayedProducts.length === 1 ? 'product' : 'products'} available
            </p>

            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={() => setFilters(DEFAULT_FILTERS)}
                className="hidden items-center gap-1 rounded-full bg-[#FAEDCD] px-3 py-1 text-xs font-semibold text-[#546350] hover:bg-[#71816D] hover:text-[#FAEDCD] transition-colors sm:inline-flex"
              >
                <RotateCcw className="h-3 w-3" />
                Clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#71816D]/35 bg-[#FAEDCD] px-4 py-2 text-xs font-semibold text-[#2C332B] shadow-sm transition-colors hover:bg-[#71816D] hover:text-[#FAEDCD] lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#71816D] text-[10px] text-[#FAEDCD]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <div className="relative flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#546350]" />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="cursor-pointer appearance-none rounded-full border border-[#71816D]/35 bg-[#FAEDCD] py-2 pl-8 pr-8 text-xs font-semibold text-[#2C332B] focus:border-[#71816D] focus:outline-none sm:text-sm"
              >
                <option value="newest">New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="popularity">Popularity</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 && (
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {filters.minPrice !== null && (
              <FilterChip
                label={`Min ₹${filters.minPrice}`}
                onRemove={() => setFilters({ ...filters, minPrice: null })}
              />
            )}
            {filters.maxPrice !== null && (
              <FilterChip
                label={`Max ₹${filters.maxPrice}`}
                onRemove={() => setFilters({ ...filters, maxPrice: null })}
              />
            )}
            {filters.colors.map((color) => (
              <FilterChip
                key={color}
                label={color}
                onRemove={() =>
                  setFilters({
                    ...filters,
                    colors: filters.colors.filter((c) => c !== color),
                  })
                }
              />
            ))}
            {filters.fabrics.map((fabric) => (
              <FilterChip
                key={fabric}
                label={fabric}
                onRemove={() =>
                  setFilters({
                    ...filters,
                    fabrics: filters.fabrics.filter((f) => f !== fabric),
                  })
                }
              />
            ))}
            {filters.availability.map((status) => (
              <FilterChip
                key={status}
                label={status}
                onRemove={() =>
                  setFilters({
                    ...filters,
                    availability: filters.availability.filter(
                      (s) => s !== status
                    ),
                  })
                }
              />
            ))}
            {filters.discountMin !== 'all' && (
              <FilterChip
                label={`${filters.discountMin}%+ Off`}
                onRemove={() => setFilters({ ...filters, discountMin: 'all' })}
              />
            )}
          </div>
        )}

        {/* Layout: Sidebar + Product Grid */}
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Desktop Sidebar Filter */}
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-24 rounded-3xl border border-[#71816D]/20 bg-[#D8E2DC]/55 p-6 shadow-sm">
              <div className="mb-5 flex items-center justify-between border-b border-[#71816D]/15 pb-3">
                <h3 className="font-serif text-2xl font-bold text-[#2C332B]">
                  Filters
                </h3>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                    className="text-xs font-semibold text-[#546350] hover:text-[#2C332B] underline underline-offset-4"
                  >
                    Reset
                  </button>
                )}
              </div>

              <FilterPanel
                filters={filters}
                onChange={setFilters}
                colors={colors}
                fabrics={fabrics}
                statuses={statuses}
                priceBounds={priceBounds}
              />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {displayedProducts.length === 0 ? (
              <div className="rounded-3xl border border-[#71816D]/20 bg-[#D8E2DC]/55 px-6 py-16 text-center">
                <h3 className="font-serif text-2xl font-bold text-[#2C332B]">
                  No pieces match your filters
                </h3>
                <p className="mt-2 text-sm text-[#566054]">
                  Try adjusting your price range, color swatch, or fabric
                  selection to explore more designs.
                </p>
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#71816D] px-5 py-2.5 text-sm font-semibold text-[#FAEDCD] hover:bg-[#546350]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Up Filter Sheet */}
      <MobileFilterSheet
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        appliedFilters={filters}
        onApply={setFilters}
        colors={colors}
        fabrics={fabrics}
        statuses={statuses}
        priceBounds={priceBounds}
      />
    </div>
  );
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#71816D] px-3 py-1 text-xs font-medium text-[#FAEDCD]">
      <span>{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="rounded-full p-0.5 hover:bg-white/20"
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

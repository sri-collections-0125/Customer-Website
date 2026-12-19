import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '../types/product';
import { formatINR, getDiscountPercent } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const discountPercent = getDiscountPercent(product);
  const hasDiscount = discountPercent > 0 && product.discountPrice !== undefined;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-[#D8E2DC]/70 border border-[#71816D]/15 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#71816D]/35">
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-[3/4] w-full overflow-hidden bg-[#D8E2DC]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Discount badge */}
        {hasDiscount && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#7A2332] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FAEDCD] shadow-sm sm:left-3 sm:top-3 sm:text-[11px]">
            {discountPercent}% Off
          </span>
        )}

        {/* Availability pill when limited or made to order */}
        {product.availability !== 'In Stock' && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-[#FAEDCD]/95 px-2.5 py-1 text-[10px] font-medium text-[#546350] shadow-sm backdrop-blur-sm sm:right-3 sm:top-3">
            {product.availability}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-medium uppercase tracking-widest text-[#566054] sm:text-[11px]">
            {product.fabric}
          </span>
          <span
            title={product.color}
            className="h-3 w-3 shrink-0 rounded-full border border-[#2C332B]/20 shadow-inner"
            style={{ backgroundColor: product.colorHex }}
          />
        </div>

        <Link to={`/product/${product.id}`} className="mb-2 flex-1">
          <h3 className="font-serif text-base font-semibold leading-snug text-[#2C332B] transition-colors group-hover:text-[#546350] line-clamp-2 sm:text-lg">
            {product.name}
          </h3>
        </Link>

        <div className="mb-3 flex flex-wrap items-baseline gap-1.5 sm:gap-2">
          <span className="text-sm font-bold text-[#2C332B] sm:text-base">
            {formatINR(hasDiscount ? product.discountPrice! : product.price)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-[#566054] line-through sm:text-sm">
              {formatINR(product.price)}
            </span>
          )}
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-auto inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#71816D]/40 bg-[#FAEDCD]/75 px-3 py-2 text-xs font-semibold text-[#2C332B] transition-all duration-200 hover:border-[#71816D] hover:bg-[#71816D] hover:text-[#FAEDCD] sm:text-sm"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}


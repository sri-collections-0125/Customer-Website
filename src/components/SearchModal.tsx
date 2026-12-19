import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useCatalogContext } from '../context/CatalogContext';
import { formatINR, getEffectivePrice } from '../utils/format';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const { products, getCategoryName } = useCatalogContext();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        getCategoryName(p.category).toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query, products, getCategoryName]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#2C332B]/50 p-3 pt-14 backdrop-blur-sm animate-fade-in sm:p-6 sm:pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl bg-[#FAEDCD] shadow-2xl border border-[#71816D]/25"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[#71816D]/20 px-4 py-3.5 sm:px-6 sm:py-4">
          <Search className="h-5 w-5 shrink-0 text-[#71816D]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sarees, half sarees, silk, emerald, jhumka..."
            className="w-full bg-transparent text-sm text-[#2C332B] placeholder:text-[#566054]/70 focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full p-1 text-[#566054] hover:bg-[#D8E2DC] hover:text-[#2C332B]"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#D8E2DC] px-3 py-1.5 text-xs font-semibold text-[#2C332B] hover:bg-[#71816D] hover:text-[#FAEDCD] transition-colors"
          >
            Close
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[65vh] overflow-y-auto subtle-scroll p-4 sm:p-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#566054]">
            {query.trim()
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'} found`
              : 'Popular Pieces'}
          </p>

          {results.length === 0 ? (
            <div className="rounded-2xl bg-[#D8E2DC]/60 px-6 py-10 text-center">
              <p className="font-serif text-xl font-semibold text-[#2C332B]">
                No matching pieces found
              </p>
              <p className="mt-1 text-sm text-[#566054]">
                Try searching for "Kanjivaram", "Organza", "Anarkali", or "Gold".
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#71816D]/15">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="group flex items-center gap-3.5 rounded-2xl p-2.5 transition-colors hover:bg-[#D8E2DC]/70"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-16 w-14 shrink-0 rounded-xl object-cover object-top bg-[#D8E2DC]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#71816D]">
                        {getCategoryName(product.category)} · {product.color}
                      </p>
                      <h4 className="truncate font-serif text-lg font-semibold text-[#2C332B] group-hover:text-[#546350]">
                        {product.name}
                      </h4>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-semibold text-[#2C332B]">
                          {formatINR(getEffectivePrice(product))}
                        </span>
                        {product.discountPrice && (
                          <span className="text-xs text-[#566054] line-through">
                            {formatINR(product.price)}
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#71816D] transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}


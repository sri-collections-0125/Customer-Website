import { Link, NavLink } from 'react-router-dom';
import { Phone, Search } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { CATEGORIES } from '../data/categories';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#71816D]/20 bg-[#FAEDCD]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 focus:outline-none group"
        >
          <div className="h-10 w-10 overflow-hidden rounded-full border border-[#71816D]/30 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
            <img
              src={STORE_CONFIG.logo}
              alt={`${STORE_CONFIG.brandName} Logo`}
              className="h-full w-full object-contain p-0.5"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-xl font-bold tracking-tight text-[#2C332B] sm:text-2xl">
              {STORE_CONFIG.brandName}
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.2em] text-[#71816D] sm:block">
              {STORE_CONFIG.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Category Navigation */}
        <nav
          aria-label="Primary categories"
          className="hidden items-center gap-1 lg:flex"
        >
          {CATEGORIES.map((cat) => (
            <NavLink
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#71816D] text-[#FAEDCD] shadow-sm'
                    : 'text-[#2C332B] hover:bg-[#D8E2DC]/80 hover:text-[#2C332B]'
                }`
              }
            >
              {cat.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions: Search + Contact */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="inline-flex items-center gap-2 rounded-full border border-[#71816D]/30 bg-[#D8E2DC]/70 px-3 py-2 text-sm font-medium text-[#2C332B] transition-colors hover:border-[#71816D] hover:bg-[#D8E2DC] sm:px-4"
          >
            <Search className="h-4 w-4 text-[#546350]" />
            <span className="hidden md:inline text-[#566054]">Search...</span>
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#71816D] px-3.5 py-2 text-xs font-semibold text-[#FAEDCD] shadow-sm transition-all duration-200 hover:bg-[#546350] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>Contact</span>
          </Link>
        </div>
      </div>
    </header>
  );
}


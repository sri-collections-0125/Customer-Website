import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Grid2x2, Home, Phone, X, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

export function MobileBottomNav() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === '/';
  const isCategory = pathname.startsWith('/category/');
  const isContact = pathname === '/contact';

  return (
    <>
      {/* Slide-up Categories Sheet */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-[#2C332B]/50 backdrop-blur-sm animate-fade-in md:hidden"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Browse categories"
        >
          <div
            className="w-full rounded-t-3xl bg-[#FAEDCD] p-5 pb-8 shadow-2xl border-t border-[#71816D]/25 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#71816D]/30" />
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-2xl font-bold text-[#2C332B]">
                Shop by Category
              </h3>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full bg-[#D8E2DC] p-2 text-[#2C332B]"
                aria-label="Close categories menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#71816D]/20 bg-[#D8E2DC]/65 p-2.5 transition-colors active:bg-[#D8E2DC]"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-14 w-14 rounded-xl object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-lg font-semibold text-[#2C332B]">
                      {cat.name}
                    </p>
                    <p className="truncate text-xs text-[#566054]">
                      {cat.subtitle}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-[#71816D]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#71816D]/25 bg-[#FAEDCD]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="grid h-16 grid-cols-3">
          <Link
            to="/"
            className={`flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
              isHome ? 'text-[#546350]' : 'text-[#566054]/80'
            }`}
          >
            <span
              className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                isHome ? 'bg-[#71816D] text-[#FAEDCD]' : ''
              }`}
            >
              <Home className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <span>Home</span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
              isCategory || drawerOpen ? 'text-[#546350]' : 'text-[#566054]/80'
            }`}
          >
            <span
              className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                isCategory || drawerOpen ? 'bg-[#71816D] text-[#FAEDCD]' : ''
              }`}
            >
              <Grid2x2 className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <span>Categories</span>
          </button>

          <Link
            to="/contact"
            className={`flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
              isContact ? 'text-[#546350]' : 'text-[#566054]/80'
            }`}
          >
            <span
              className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                isContact ? 'bg-[#71816D] text-[#FAEDCD]' : ''
              }`}
            >
              <Phone className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <span>Contact</span>
          </Link>
        </div>
      </nav>
    </>
  );
}


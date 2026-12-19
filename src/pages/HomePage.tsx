import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useCatalogContext } from '../context/CatalogContext';
import { ProductCard } from '../components/ProductCard';
import { buildGeneralWhatsAppUrl, getTelUrl } from '../utils/format';

export function HomePage() {
  const { categories, products } = useCatalogContext();

  const newArrivals = [
    products.find((p) => p.id === 'saree-1'),
    products.find((p) => p.id === 'half-saree-2'),
    products.find((p) => p.id === 'dress-1'),
    products.find((p) => p.id === 'jewellery-3'),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  const featuredProducts = [
    products.find((p) => p.id === 'saree-2'),
    products.find((p) => p.id === 'half-saree-1'),
    products.find((p) => p.id === 'dress-2'),
    products.find((p) => p.id === 'jewellery-1'),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-[#FAEDCD]">
      {/* =================== HERO SECTION =================== */}
      <section className="relative overflow-hidden bg-[#2C332B]">
        <div className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-end sm:items-center">
          <img
            src="./images/hero-banner.jpg"
            alt="Sri Collection Indian Ethnic Silk Saree"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
          />
          {/* Gradient overlay for warm contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C332B]/90 via-[#2C332B]/45 to-[#2C332B]/20 sm:bg-gradient-to-r sm:from-[#2C332B]/85 sm:via-[#2C332B]/45 sm:to-transparent" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FAEDCD]/35 bg-[#71816D]/60 px-3.5 py-1.5 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#FAEDCD]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAEDCD]">
                  {STORE_CONFIG.brandName} · {STORE_CONFIG.tagline}
                </span>
              </div>

              <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#FAEDCD] sm:text-5xl lg:text-6xl">
                Timeless Grace in Every Weave
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAEDCD]/90 sm:text-base lg:text-lg">
                Discover handpicked Kanjivaram silks, traditional half sarees,
                elegant festive dresses, and heritage imitation jewellery curated
                for life&apos;s treasured celebrations.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#categories"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAEDCD] px-6 py-3 text-sm font-semibold text-[#2C332B] shadow-lg transition-all duration-200 hover:bg-[#D8E2DC] hover:scale-[1.02]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAEDCD]/60 bg-[#71816D]/50 px-5 py-3 text-sm font-semibold text-[#FAEDCD] backdrop-blur-sm transition-all duration-200 hover:bg-[#71816D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================== BOUTIQUE ASSURANCE BAR =================== */}
      <section className="border-b border-[#71816D]/15 bg-[#D8E2DC]/65">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-5 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#71816D]/15 text-[#546350]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#2C332B]">
                Handpicked Ethnic Craft
              </p>
              <p className="text-xs text-[#566054]">
                Curated silks, handlooms & heritage jewellery
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#71816D]/15 text-[#546350]">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#2C332B]">
                Personal WhatsApp Styling
              </p>
              <p className="text-xs text-[#566054]">
                Quick enquiry, videos & availability confirmation
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#71816D]/15 text-[#546350]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#2C332B]">
                Trusted Boutique Quality
              </p>
              <p className="text-xs text-[#566054]">
                Carefully checked fabric & finish before dispatch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================== SHOP BY CATEGORY =================== */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#71816D]">
              Curated Wardrobe
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#2C332B] sm:text-4xl lg:text-5xl">
              Shop by Category
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#566054]">
            Browse our four signature collections crafted for weddings,
            festivals, and refined everyday elegance.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-[#D8E2DC] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-3xl"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C332B]/85 via-[#2C332B]/20 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                <p className="hidden text-[10px] font-medium uppercase tracking-widest text-[#D8E2DC] sm:block">
                  {category.subtitle}
                </p>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-bold text-[#FAEDCD] sm:text-2xl">
                    {category.name}
                  </h3>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FAEDCD]/20 text-[#FAEDCD] backdrop-blur-sm transition-all duration-200 group-hover:bg-[#FAEDCD] group-hover:text-[#2C332B] sm:h-8 sm:w-8">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =================== NEW ARRIVALS =================== */}
      <section className="bg-[#D8E2DC]/55 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#71816D]">
                Fresh from the Loom
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#2C332B] sm:text-4xl lg:text-5xl">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/category/sarees"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#546350] hover:text-[#2C332B] sm:text-sm"
            >
              <span>View All Sarees</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* =================== FEATURED COLLECTIONS =================== */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Promotional Banner */}
        <div className="relative mb-10 overflow-hidden rounded-3xl bg-[#2C332B] shadow-lg sm:mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[260px] lg:col-span-7 lg:min-h-[380px]">
              <img
                src="./images/featured-banner.jpg"
                alt="Featured bridal and festive silk saree collection"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C332B]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#71816D]" />
            </div>

            <div className="flex flex-col justify-center bg-[#71816D] p-7 text-[#FAEDCD] sm:p-10 lg:col-span-5 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8E2DC]">
                Signature Edit
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                The Festive &amp; Bridal Silk Showcase
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D8E2DC] sm:text-base">
                Rich antique gold zari weaves paired with temple jewellery and
                pastel handloom accents — curated for unforgettable wedding
                mornings and festive evenings.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/category/half-sarees"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAEDCD] px-5 py-2.5 text-sm font-semibold text-[#2C332B] transition-colors hover:bg-[#D8E2DC]"
                >
                  <span>Explore Half Sarees</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/category/imitation-jewellery"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAEDCD]/50 px-5 py-2.5 text-sm font-semibold text-[#FAEDCD] transition-colors hover:bg-[#FAEDCD]/15"
                >
                  <span>View Jewellery</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Trending Picks Grid */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#71816D]">
              Most Loved
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold text-[#2C332B] sm:text-3xl">
              Featured Collections
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* =================== DIRECT ENQUIRY CTA =================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="rounded-3xl border border-[#71816D]/25 bg-[#D8E2DC]/80 px-6 py-10 text-center shadow-sm sm:px-12 sm:py-14">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#71816D] text-[#FAEDCD]">
            <Truck className="h-5 w-5" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-[#2C332B] sm:text-4xl">
            Looking for Something Special?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#566054] sm:text-base">
            Connect directly with {STORE_CONFIG.brandName} for close-up fabric
            photos, custom colour requests, bridal trousseau curation, and
            instant order enquiries.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02] hover:bg-[#1fb858]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </a>
            <a
              href={getTelUrl()}
              className="inline-flex items-center gap-2 rounded-full border border-[#71816D] bg-[#FAEDCD] px-6 py-3 text-sm font-semibold text-[#2C332B] transition-colors hover:bg-[#71816D] hover:text-[#FAEDCD]"
            >
              <Phone className="h-4 w-4" />
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

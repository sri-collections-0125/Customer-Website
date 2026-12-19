import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useCatalogContext } from '../context/CatalogContext';
import { STORE_CONFIG } from '../config/store';
import {
  buildProductEnquiryUrl,
  formatINR,
  getDiscountPercent,
  getTelUrl,
} from '../utils/format';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { products, getCategoryName } = useCatalogContext();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-4xl font-bold text-[#2C332B]">
          Product Not Found
        </h1>
        <p className="mt-3 text-sm text-[#566054]">
          This item may no longer be available in our showcase catalogue.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#71816D] px-6 py-3 text-sm font-semibold text-[#FAEDCD]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Showcase
        </Link>
      </div>
    );
  }

  const categoryName = getCategoryName(product.category);
  const discountPercent = getDiscountPercent(product);
  const hasDiscount = discountPercent > 0 && product.discountPrice !== undefined;

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <div className="bg-[#FAEDCD] pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#566054]"
        >
          <Link to="/" className="hover:text-[#2C332B]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            to={`/category/${product.category}`}
            className="hover:text-[#2C332B]"
          >
            {categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-[#2C332B]">{product.name}</span>
        </nav>

        {/* Main Detail Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Single Large Product Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#71816D]/20 bg-[#D8E2DC] shadow-md">
              <img
                src={product.image}
                alt={product.name}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              {hasDiscount && (
                <span className="absolute left-4 top-4 rounded-full bg-[#7A2332] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FAEDCD] shadow-sm">
                  {discountPercent}% Off
                </span>
              )}
            </div>
          </div>

          {/* Product Details & Enquiry CTAs */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to={`/category/${product.category}`}
                className="rounded-full bg-[#D8E2DC] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#546350] hover:bg-[#71816D] hover:text-[#FAEDCD] transition-colors"
              >
                {categoryName}
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#71816D]/25 bg-[#FAEDCD] px-3 py-1 text-xs font-medium text-[#2C332B]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#71816D]" />
                {product.availability}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#2C332B] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-bold text-[#2C332B] sm:text-3xl">
                {formatINR(hasDiscount ? product.discountPrice! : product.price)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base text-[#566054] line-through sm:text-lg">
                    {formatINR(product.price)}
                  </span>
                  <span className="rounded-full bg-[#7A2332]/10 px-2.5 py-0.5 text-xs font-semibold text-[#7A2332]">
                    Save {formatINR(product.price - product.discountPrice!)}
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-[#566054]">
              Inclusive of taxes · Contact us for shipping & blouse tailoring details
            </p>

            {/* Color Preview */}
            <div className="mt-5 flex items-center gap-2.5">
              <span
                className="h-5 w-5 rounded-full border border-[#2C332B]/25 shadow-inner"
                style={{ backgroundColor: product.colorHex }}
              />
              <span className="text-sm font-medium text-[#2C332B]">
                Shade: <span className="text-[#566054]">{product.color}</span>
              </span>
            </div>

            {/* Description */}
            <p className="mt-5 text-sm leading-relaxed text-[#2C332B]/90 sm:text-base">
              {product.description}
            </p>

            {/* Prominent Enquiry Buttons */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={buildProductEnquiryUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition-all duration-200 hover:scale-[1.01] hover:bg-[#1fb858]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={getTelUrl()}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#71816D] px-6 py-4 text-sm font-bold text-[#FAEDCD] shadow-md transition-all duration-200 hover:bg-[#546350]"
              >
                <Phone className="h-5 w-5" />
                <span>Call Us</span>
              </a>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-xs text-[#566054]">
              <Sparkles className="h-3.5 w-3.5 text-[#71816D]" />
              WhatsApp opens with &ldquo;{product.name}&rdquo; prefilled for
              quick enquiry at {STORE_CONFIG.phoneDisplay}.
            </p>

            {/* Specifications Table */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#71816D]/20 bg-[#D8E2DC]/55">
              <div className="border-b border-[#71816D]/15 px-5 py-3.5">
                <h2 className="font-serif text-xl font-bold text-[#2C332B]">
                  Product Specifications
                </h2>
              </div>
              <dl className="divide-y divide-[#71816D]/15">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-5 gap-3 px-5 py-3 text-sm"
                  >
                    <dt className="col-span-2 font-semibold text-[#546350]">
                      {spec.label}
                    </dt>
                    <dd className="col-span-3 text-[#2C332B]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 border-t border-[#71816D]/20 pt-12">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#71816D]">
                  More in {categoryName}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#2C332B] sm:text-3xl">
                  You May Also Like
                </h2>
              </div>
              <Link
                to={`/category/${product.category}`}
                className="text-xs font-semibold text-[#546350] underline underline-offset-4 hover:text-[#2C332B] sm:text-sm"
              >
                View all
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}


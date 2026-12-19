import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { CATEGORIES } from '../data/categories';
import { buildGeneralWhatsAppUrl, getTelUrl } from '../utils/format';

export function Footer() {
  return (
    <footer className="bg-[#71816D] text-[#FAEDCD] pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-[#FAEDCD]/60 bg-white shadow-md">
                <img
                  src={STORE_CONFIG.logo}
                  alt={`${STORE_CONFIG.brandName} Logo`}
                  className="h-full w-full object-contain p-0.5"
                />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#FAEDCD]">
                  {STORE_CONFIG.brandName}
                </h2>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D8E2DC]">
                  {STORE_CONFIG.tagline}
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#D8E2DC]">
              A curated Indian ethnic fashion & textile showcase celebrating
              timeless sarees, half sarees, refined ethnic wear, and heritage
              imitation jewellery.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h3 className="mb-4 font-serif text-xl font-semibold text-[#FAEDCD]">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8E2DC]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Contact & Store Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Enquiry */}
          <div>
            <h3 className="mb-4 font-serif text-xl font-semibold text-[#FAEDCD]">
              Enquire Directly
            </h3>
            <ul className="space-y-3 text-sm text-[#D8E2DC]">
              <li>
                <a
                  href={getTelUrl()}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FAEDCD]" />
                  <span>{STORE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#FAEDCD]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-[#D8E2DC]/90">
              Share any product name on WhatsApp to confirm availability, fabric
              details, blouse stitching options, and dispatch timelines.
            </p>
          </div>

          {/* Store Address & Hours */}
          <div>
            <h3 className="mb-4 font-serif text-xl font-semibold text-[#FAEDCD]">
              Visit Our Boutique
            </h3>
            <div className="space-y-3 text-sm text-[#D8E2DC]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FAEDCD]" />
                <span>
                  {STORE_CONFIG.addressLine1}
                  <br />
                  {STORE_CONFIG.addressLine2}
                </span>
              </p>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FAEDCD]" />
                <div className="space-y-1">
                  {STORE_CONFIG.businessHours.map((item) => (
                    <p key={item.days}>
                      <span className="font-medium text-[#FAEDCD]">
                        {item.days}:
                      </span>{' '}
                      {item.hours}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FAEDCD]/20 pt-6 text-xs text-[#D8E2DC] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p>Product Showcase & Enquiry Catalogue · Direct WhatsApp Orders</p>
        </div>
      </div>
    </footer>
  );
}


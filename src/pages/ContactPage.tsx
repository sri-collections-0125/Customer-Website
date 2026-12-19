import { useState, type FormEvent } from 'react';
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import {
  buildGeneralWhatsAppUrl,
  buildWhatsAppUrl,
  getTelUrl,
} from '../utils/format';

export function ContactPage() {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState('Sarees');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hello ${STORE_CONFIG.brandName},\nName: ${name || 'Customer'}\nInterested in: ${interest}\nMessage: ${message || 'I would like to know more about your collection.'}`;
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#FAEDCD] pb-16">
      {/* Header Banner */}
      <section className="bg-[#71816D] px-4 py-14 text-center text-[#FAEDCD] sm:py-16">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8E2DC]">
            We&apos;d Love to Assist You
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Contact {STORE_CONFIG.brandName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#D8E2DC] sm:text-base">
            Enquire directly about product availability, silk weave details,
            custom colour sourcing, or book a personal boutique visit.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-start rounded-3xl border border-[#71816D]/20 bg-[#D8E2DC]/70 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm">
              <MessageCircle className="h-6 w-6" />
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#2C332B]">
              WhatsApp Enquiry
            </h2>
            <p className="mt-1 text-sm text-[#566054]">
              Fastest way to check stock, price & fabric photos.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#546350] group-hover:underline underline-offset-4">
              Start WhatsApp Chat →
            </span>
          </a>

          <a
            href={getTelUrl()}
            className="group flex flex-col items-start rounded-3xl border border-[#71816D]/20 bg-[#D8E2DC]/70 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#71816D] text-[#FAEDCD] shadow-sm">
              <Phone className="h-6 w-6" />
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#2C332B]">
              Call the Boutique
            </h2>
            <p className="mt-1 text-sm text-[#566054]">
              Speak with us directly during store hours.
            </p>
            <span className="mt-4 text-base font-bold text-[#2C332B] group-hover:text-[#546350]">
              {STORE_CONFIG.phoneDisplay}
            </span>
          </a>

          <div className="flex flex-col items-start rounded-3xl border border-[#71816D]/20 bg-[#D8E2DC]/70 p-6 shadow-sm sm:col-span-2 lg:col-span-1">
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#71816D] text-[#FAEDCD] shadow-sm">
              <MapPin className="h-6 w-6" />
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#2C332B]">
              Boutique Address
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#566054]">
              {STORE_CONFIG.addressLine1}
              <br />
              {STORE_CONFIG.addressLine2}
            </p>
          </div>
        </div>

        {/* Lower Split: Enquiry Form + Hours */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* WhatsApp Message Builder */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#71816D]/20 bg-[#D8E2DC]/55 p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <h2 className="font-serif text-2xl font-bold text-[#2C332B] sm:text-3xl">
              Send an Enquiry via WhatsApp
            </h2>
            <p className="mt-1.5 text-sm text-[#566054]">
              Fill in your details below and we&apos;ll open WhatsApp with your
              message ready to send.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#546350]">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#71816D]/30 bg-[#FAEDCD] px-4 py-3 text-sm text-[#2C332B] placeholder:text-[#566054]/60 focus:border-[#71816D] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#546350]">
                  Interested Category
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full rounded-xl border border-[#71816D]/30 bg-[#FAEDCD] px-4 py-3 text-sm text-[#2C332B] focus:border-[#71816D] focus:outline-none"
                >
                  <option value="Sarees">Sarees</option>
                  <option value="Half Sarees">Half Sarees</option>
                  <option value="Dresses">Dresses</option>
                  <option value="Imitation Jewellery">Imitation Jewellery</option>
                  <option value="Bridal / Festive Styling">
                    Bridal / Festive Styling
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#546350]">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Mention any product name, colour preference, or occasion..."
                  className="w-full rounded-xl border border-[#71816D]/30 bg-[#FAEDCD] px-4 py-3 text-sm text-[#2C332B] placeholder:text-[#566054]/60 focus:border-[#71816D] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#71816D] px-6 py-3.5 text-sm font-semibold text-[#FAEDCD] shadow-sm transition-colors hover:bg-[#546350] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Continue to WhatsApp</span>
              </button>
            </div>
          </form>

          {/* Store Hours & Brand Info */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#71816D]/20 bg-[#D8E2DC]/55 p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-[#71816D]" />
                <h3 className="font-serif text-2xl font-bold text-[#2C332B]">
                  Business Hours
                </h3>
              </div>
              <ul className="space-y-3 text-sm">
                {STORE_CONFIG.businessHours.map((item) => (
                  <li
                    key={item.days}
                    className="flex items-center justify-between border-b border-[#71816D]/15 pb-2.5 last:border-0 last:pb-0"
                  >
                    <span className="font-medium text-[#2C332B]">
                      {item.days}
                    </span>
                    <span className="text-[#566054]">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#71816D]/20 bg-[#71816D] p-6 text-[#FAEDCD] shadow-sm sm:p-8">
              <div className="flex items-center gap-3.5">
                <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-[#FAEDCD]/60 bg-white">
                  <img
                    src={STORE_CONFIG.logo}
                    alt={`${STORE_CONFIG.brandName} Logo`}
                    className="h-full w-full object-contain p-0.5"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold">
                    {STORE_CONFIG.brandName}
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#D8E2DC]">
                    {STORE_CONFIG.tagline}
                  </p>
                </div>
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-[#D8E2DC]">
                <Mail className="h-4 w-4 shrink-0 text-[#FAEDCD]" />
                <span>{STORE_CONFIG.email}</span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#D8E2DC]">
                <Phone className="h-4 w-4 shrink-0 text-[#FAEDCD]" />
                <span>{STORE_CONFIG.phoneDisplay}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


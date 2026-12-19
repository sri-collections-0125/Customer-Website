import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../utils/format';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sri Collection on WhatsApp"
      className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:scale-105 hover:bg-[#1fb858] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-[#FAEDCD] md:bottom-6 md:right-6 md:px-5"
    >
      <MessageCircle className="h-5 w-5 fill-white/15" strokeWidth={2.2} />
      <span className="hidden text-sm font-semibold tracking-wide sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}


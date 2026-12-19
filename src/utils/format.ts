import { STORE_CONFIG } from '../config/store';
import type { Product } from '../types/product';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getEffectivePrice(product: Product): number {
  return product.discountPrice ?? product.price;
}

export function getDiscountPercent(product: Product): number {
  if (!product.discountPrice || product.discountPrice >= product.price) {
    return 0;
  }
  return Math.round(((product.price - product.discountPrice) / product.price) * 100);
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildProductEnquiryUrl(product: Product): string {
  const priceText = formatINR(getEffectivePrice(product));
  const message = `Hello ${STORE_CONFIG.brandName}, I am interested in "${product.name}" (${priceText}, Color: ${product.color}). Could you please share availability and further details?`;
  return buildWhatsAppUrl(message);
}

export function buildGeneralWhatsAppUrl(): string {
  const message = `Hello ${STORE_CONFIG.brandName}, I would like to enquire about your ethnic fashion collection.`;
  return buildWhatsAppUrl(message);
}

export function getTelUrl(): string {
  return `tel:${STORE_CONFIG.phoneHref}`;
}


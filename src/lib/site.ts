import type { InquiryItem, Product } from '../types';

export const PHONE_NUMBER = '+918791864565';
export const DISPLAY_PHONE = '+91 8791864565';
export const OFFICIAL_EMAIL = 'info@gracesports.in';
export const FACTORY_ADDRESS = 'Kanker Khera, Meerut Cantt, Meerut, Uttar Pradesh 250001';
export const SITE_URL = 'https://gracesports.in';

const WHATSAPP_NUMBER = '918791864565';

export function createProductWhatsAppUrl(
  product: Product,
  quantity = 1,
  variationName?: string,
  effectivePrice?: number,
): string {
  const price = effectivePrice ?? product.price;
  const productName = variationName ? `${product.name} (${variationName})` : product.name;
  const text =
    'Hello Grace Sport,\n\n' +
    `I would like a quote for:\n` +
    `Product: ${productName}\n` +
    `Category: ${product.category}\n` +
    `Price: ₹${price.toLocaleString('en-IN')}${quantity > 1 ? ` (Qty: ${quantity})` : ''}\n\n` +
    'Please share availability, bulk pricing and delivery details.';

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function createBulkInquiryWhatsAppUrl(items: InquiryItem[], customNotes?: string): string {
  const total = items.reduce((sum, item) => {
    const price = item.variation?.price ?? item.product.price;
    return sum + price * item.quantity;
  }, 0);

  let text =
    'Hello Grace Sport,\n\n' +
    'I would like a quotation for the following items:\n\n';

  items.forEach((item, index) => {
    const price = item.variation?.price ?? item.product.price;
    const name = item.variation ? `${item.product.name} (${item.variation.name})` : item.product.name;
    text += `${index + 1}. ${name}\n`;
    text += `   Quantity: ${item.quantity}\n`;
    text += `   Price: ₹${(price * item.quantity).toLocaleString('en-IN')}\n`;
  });

  text += `\nEstimated total: ₹${total.toLocaleString('en-IN')}\n`;

  if (customNotes?.trim()) {
    text += `Delivery city / academy: ${customNotes.trim()}\n`;
  }

  text += '\nPlease confirm shipping time, freight cost and invoice terms.';

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function createGeneralWhatsAppUrl(message?: string): string {
  const text =
    message ||
    'Hello Grace Sport, I would like to know more about your table tennis products and academy pricing.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

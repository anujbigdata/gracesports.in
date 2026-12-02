import type { Product } from '../types';

export function formatINR(value: number): string {
  return value === 0 ? 'Free' : `₹${value.toLocaleString('en-IN')}`;
}

export function productPriceLabel(product: Product): string {
  if (product.variations && product.variations.length > 0) {
    return `From ${formatINR(product.price)}`;
  }
  return formatINR(product.price);
}

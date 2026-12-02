import type { Product } from '../types';

export function matchesProductQuery(product: Product, query: string): boolean {
  const term = query.trim().toLowerCase();
  if (!term) return true;

  const haystack = [
    product.name,
    product.category,
    product.shortDescription,
    product.description,
    product.badge,
    ...product.specifications.flatMap((spec) => [spec.label, spec.value]),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return term.split(/\s+/).every((word) => haystack.includes(word));
}

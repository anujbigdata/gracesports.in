export type CategoryId = 'all' | 'tables' | 'balls' | 'accessories' | 'arena' | 'sportswear' | 'flooring';
export type ProductCategory = Exclude<CategoryId, 'all'>;

export interface ProductVariation {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  featured?: boolean;
  badge?: string;
  image: string;
  galleryImages?: string[];
  shortDescription: string;
  description: string;
  specifications: { label: string; value: string }[];
  dimensions?: string;
  weight?: string;
  isPopular?: boolean;
  variations?: ProductVariation[];
}

export interface Category {
  id: ProductCategory;
  name: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  academy: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  thumbnail: string;
  width?: number;
  height?: number;
}

export interface InquiryItem {
  product: Product;
  quantity: number;
  variation?: ProductVariation;
}

export type ActiveTab = 'home' | 'catalogue' | 'about' | 'gallery' | 'contact';

import manifest from './gallery-manifest.json';
import type { GalleryItem } from '../types';

type GalleryManifestEntry = {
  file: string;
  width: number | null;
  height: number | null;
};

function titleFromFile(file: string, index: number): string {
  const base = file.replace(/\.webp$/i, '');
  const lower = base.toLowerCase();

  if (lower.includes('ball')) return 'Grace Sport table tennis balls';
  if (lower.includes('table')) return `Grace Sport table tennis table ${index + 1}`;
  if (/^img-\d+$/i.test(base)) return `Grace Sport table tennis equipment ${index + 1}`;

  return base.replace(/^gs\b/i, 'GS').replace(/^tt\b/i, 'TT');
}

const entries = manifest as GalleryManifestEntry[];

export const GALLERY_ITEMS: GalleryItem[] = entries.map((entry, index) => {
  const title = titleFromFile(entry.file, index);
  return {
    id: `gallery-${index + 1}`,
    title,
    image: encodeURI(`/images/gallery/${entry.file}`),
    thumbnail: encodeURI(`/images/gallery/thumbs/${entry.file}`),
    width: entry.width ?? undefined,
    height: entry.height ?? undefined,
  };
});
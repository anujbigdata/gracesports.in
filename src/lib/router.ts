import type { ActiveTab } from '../types';

export const TABS: ActiveTab[] = ['home', 'catalogue', 'about', 'gallery', 'contact'];

export const TAB_PATHS: Record<ActiveTab, string> = {
  home: '/',
  catalogue: '/catalogue',
  about: '/about',
  gallery: '/gallery',
  contact: '/contact',
};

export const TAB_META: Record<ActiveTab, { title: string; description: string }> = {
  home: {
    title: 'Grace Sport | Table Tennis Equipment Manufacturer in Meerut, India',
    description:
      'Grace Sport manufactures table tennis tables, balls, arena equipment, sportswear and accessories for academies, clubs and players across India.',
  },
  catalogue: {
    title: 'Table Tennis Catalogue | Tables, Balls & Accessories | Grace Sport',
    description:
      'Browse Grace Sport table tennis tables, TTFI-approved balls, arena barriers, flooring, sportswear and academy accessories with factory-direct pricing.',
  },
  about: {
    title: 'About Grace Sport | Table Tennis Manufacturer Since 2021',
    description:
      'Learn about Grace Sport, a Meerut-based table tennis manufacturer founded in 2021 to make competition-grade equipment accessible to grassroots players.',
  },
  gallery: {
    title: 'Gallery | Grace Sport Table Tennis Equipment in Action',
    description:
      'See Grace Sport tables, balls, arena equipment and academy installations in use across India.',
  },
  contact: {
    title: 'Contact Grace Sport | Factory, Phone & WhatsApp',
    description:
      'Contact Grace Sport in Meerut for product enquiries, academy quotations, dealer pricing and factory visits. Call, email or message us on WhatsApp.',
  },
};

export function pathForTab(tab: ActiveTab): string {
  return TAB_PATHS[tab];
}

export function tabFromLocation(pathname: string, hash = ''): ActiveTab {
  const cleanPath = (pathname.replace(/\/+$/, '') || '/').toLowerCase();

  if (cleanPath === '/' || cleanPath === '/index.html') {
    const hashTab = hash.replace(/^#\/?/, '').toLowerCase() as ActiveTab;
    return TABS.includes(hashTab) ? hashTab : 'home';
  }

  const slug = cleanPath.slice(1) as ActiveTab;
  if (TABS.includes(slug)) return slug;

  const hashTab = hash.replace(/^#\/?/, '').toLowerCase() as ActiveTab;
  return TABS.includes(hashTab) ? hashTab : 'home';
}

import { Category, Product } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'tables',
    name: 'Tables',
    image: '/images/categories/grace sport table.webp',
    description: 'ITTF standard competition, academy & club foldable tables'
  },
  {
    id: 'balls',
    name: 'Balls',
    image: '/images/categories/grace balls.webp',
    description: '144-pack seamless ABS competition Gold, Unique & Practice balls'
  },
  {
    id: 'sportswear',
    name: 'Sportswear',
    image: '/images/categories/grace sportwear.webp',
    description: 'Custom sublimated lightweight dry-fit jerseys for academies & clubs'
  },
  {
    id: 'arena',
    name: 'Arena',
    image: '/images/categories/grace arena.webp',
    description: 'Surround barriers, referee podiums & court equipment'
  },
  {
    id: 'flooring',
    name: 'Flooring',
    image: '/images/categories/grace flooring.webp',
    description: 'Shock-absorbing anti-skid embossed PVC sports academy matting'
  },
  {
    id: 'accessories',
    name: 'Accessories',
    image: '/images/categories/grace assessories.webp',
    description: 'Ball pickers, returnboards, catcher nets, stands & heavy covers'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'gs-sonic-pro',
    name: 'GS SONIC PRO MODEL',
    category: 'tables',
    price: 65000,
    originalPrice: 72000,
    inStock: true,
    featured: true,
    badge: 'CHAMPIONSHIP SERIES',
    isPopular: true,
    image: '/images/products/tables/gs sonic pro model.webp',
    galleryImages: [],
    shortDescription: 'Top thickness 25 mm, Premium Black Top, Frame size 25×50 mm',
    description: 'Top thickness 25 mm\nPremium Black Top\nFrame size 25×50 mm\nAssembly size 50×50 mm\nWheel size 100 mm\nComes with TT Net\nPowder coating texture',
    specifications: []
  },
  {
    id: 'gs-sonic-x',
    name: 'GS SONIC X MODEL',
    category: 'tables',
    price: 60000,
    originalPrice: 66000,
    inStock: true,
    featured: true,
    image: '/images/products/tables/GS SONIC X MODEL.webp',
    galleryImages: [],
    shortDescription: 'Top thickness 25 mm, Premium Black Top, Frame size 25×50 mm',
    description: 'Top thickness 25 mm\nPremium Black Top\nFrame size 25×50 mm\nAssembly size 50×50 mm\nWheel size 100 mm\nComes with TT Net\nPowder coating texture',
    specifications: []
  },
  {
    id: 'gs-professional',
    name: 'GS PROFESSIONAL MODEL',
    category: 'tables',
    price: 55000,
    originalPrice: 62000,
    inStock: true,
    featured: true,
    isPopular: true,
    image: '/images/products/tables/gs professional model.webp',
    galleryImages: [],
    shortDescription: 'Top thickness 25 mm, Frame size 25×50 mm',
    description: 'Top thickness 25 mm\nFrame size 25×50 mm\nAssembly size 50×50 mm\nWheel size 100 mm\nComes with TT Net\nPowder coating texture',
    specifications: []
  },
  {
    id: 'gs-tournament',
    name: 'GS TOURNAMENT MODEL',
    category: 'tables',
    price: 50000,
    originalPrice: 56000,
    inStock: true,
    image: '/images/products/tables/GS TOURNAMENT MODEL.webp',
    galleryImages: [],
    shortDescription: 'Top thickness 25 mm, Frame size 25×50 mm',
    description: 'Top thickness 25 mm\nFrame size 25×50 mm\nAssembly size 50×50 mm\nWheel size 100 mm\nComes with TT Net\nPowder coating texture',
    specifications: []
  },
  {
    id: 'gs-club-model',
    name: 'GS CLUB MODEL',
    category: 'tables',
    price: 43000,
    originalPrice: 48000,
    inStock: true,
    image: '/images/products/tables/GS CLUB MODEL.webp',
    galleryImages: [],
    shortDescription: 'Top thickness 18 mm, Frame size 25×50 mm',
    description: 'Top thickness 18 mm\nFrame size 25×50 mm\nAssembly size 50×50 mm\nWheel size 50 mm\nComes with TT Net\nPowder coating texture',
    specifications: []
  },
  {
    id: 'gs-fun-table',
    name: 'GS FUN TABLE',
    category: 'tables',
    price: 15000,
    originalPrice: 18000,
    inStock: true,
    image: '/images/products/tables/GS FUN TABLE.webp',
    galleryImages: [],
    shortDescription: 'Top thickness 25 mm, Premium Black Top, Frame size 25×38 mm',
    description: 'Top thickness 25 mm\nPremium Black Top\nFrame size 25×38 mm\nAssembly size 25×25 mm\nComes with TT Net\nPowder coating texture',
    specifications: []
  },
  {
    id: 'three-star-gold',
    name: 'THREE STAR GOLD 40+',
    category: 'balls',
    price: 9600,
    originalPrice: 11000,
    inStock: true,
    featured: true,
    isPopular: true,
    image: '/images/products/balls/THREE STAR GOLD 40+.webp',
    galleryImages: [],
    shortDescription: '3-star ABS 40+ competition ball with seam · Pack of 144',
    description: '3-star competition ball\nABS 40+ material with seam\nStable bounce and excellent spin\nConsistent roundness and hardness\nPack of 144 balls',
    specifications: []
  },
  {
    id: 'two-star-unique',
    name: 'TWO STAR UNIQUE 40+',
    category: 'balls',
    price: 6000,
    originalPrice: 7000,
    inStock: true,
    image: '/images/products/balls/TWO STAR UNIQUE 40+.webp',
    galleryImages: [],
    shortDescription: '2-star ABS 40+ training ball with seam · Pack of 144',
    description: '2-star training ball\nABS 40+ material with seam\nStable bounce and reliable spin\nPack of 144 balls',
    specifications: []
  },
  {
    id: 'one-star-practice',
    name: 'ONE STAR PRACTICE 40+',
    category: 'balls',
    price: 3600,
    originalPrice: 4200,
    inStock: true,
    image: '/images/products/balls/ONE STAR PRACTICE 40+.webp',
    galleryImages: [],
    shortDescription: '1-star ABS 40+ practice ball · Pack of 144',
    description: '1-star practice ball\nABS 40+ material with seam\nBuilt for high-volume training\nPack of 144 balls',
    specifications: []
  },
  {
    id: 'portable-ball-catcher-net',
    name: 'GS PORTABLE BALL CATCHER NET',
    category: 'accessories',
    price: 20000,
    originalPrice: 24000,
    inStock: true,
    featured: true,
    image: '/images/products/Accessories/GS PORTABLE BALL CATCHER NET.webp',
    galleryImages: [],
    shortDescription: 'Brand : Grace Sport, Easy to install, No miss the ball',
    description: 'Brand : Grace Sport\nEasy to install\nNo miss the ball, save time\nSide length extension\nVelcro design\nHigh quality gauze',
    specifications: []
  },
  {
    id: 'gs-returnboard',
    name: 'GS RETURNBOARD',
    category: 'accessories',
    price: 18000,
    originalPrice: 21000,
    inStock: true,
    image: '/images/products/Accessories/GS RETURNBOARD.webp',
    galleryImages: [],
    shortDescription: 'Brand : Grace Sport, Top Size: 1525*48 mm, All Angle Adjustable',
    description: 'Brand : Grace Sport\nTop Size: 1525*48 mm\nTop Thikness: 15mm Ply Non Rubber\nFrame Size: 25 mm Round\nLeg Size: 75 to 150 cms\nAll Angle Adjustable',
    specifications: []
  },
  {
    id: 'gs-steel-balls-holder',
    name: 'GS STEEL BALLS HOLDER',
    category: 'accessories',
    price: 6000,
    originalPrice: 7500,
    inStock: true,
    image: '/images/products/Accessories/gs steel balls holder.webp',
    galleryImages: [],
    shortDescription: 'Brand : Grace Sport, Full body stainless steel',
    description: 'Brand : Grace Sport\nStable and durable table tennis collector\nwith full body stainless steel\nHeight Adjustable\nEquipped with four universal wheels made\nof rubber for easy movement and floor\nprotection',
    specifications: []
  },
  {
    id: 'gs-balls-holder',
    name: 'GS BALLS HOLDER',
    category: 'accessories',
    price: 5000,
    originalPrice: 6200,
    inStock: true,
    image: '/images/products/Accessories/GS BALLS HOLDER.webp',
    galleryImages: [],
    shortDescription: 'Brand : Grace Sport, Stable and durable table tennis collector',
    description: 'Brand : Grace Sport\nStable and durable table tennis collector\nwith stainless steel bracket and mesh\nbasket\nHeight Adjustable\nEquipped with three universal wheels made\nof rubber for easy movement and floor\nprotection',
    specifications: []
  },
  {
    id: 'gs-ball-picker',
    name: 'GS BALL PICKER',
    category: 'accessories',
    price: 5000,
    originalPrice: 6000,
    inStock: true,
    isPopular: true,
    image: '/images/products/Accessories/gs ball picker.webp',
    galleryImages: [],
    shortDescription: 'Brand : Grace Sport, Material: Net cloth, Stainless steel',
    description: 'Brand : Grace Sport\nMaterial: Net cloth, Stainless steel\nPacking Size: 94×22.5x23cm\nThe premium Ping-Pong ball retriever\nfeatures a durable rod body and a\nconvenient pick-up net bag for long-term\nuse, ensuring quick and easy ball retrieval.',
    specifications: []
  },
  {
    id: 'gs-table-net-clamp',
    name: 'GS TABLE NET CLAMP',
    category: 'accessories',
    price: 2800,
    originalPrice: 3500,
    inStock: true,
    image: '/images/products/Accessories/GS TABLE NET CLAMP.webp',
    galleryImages: [],
    shortDescription: 'High-quality and innovative retractable table tennis net with adjustable length',
    description: 'High-quality and innovative retractable table\ntennis net with adjustable length and push\nclamps\n\nPlay your favorite table-tennis game anytime,\nanywhere with this easy to use, portable and\ninnovative product',
    specifications: []
  },
  {
    id: 'iron-rackets-1kg',
    name: 'GS IRON RACKETS',
    category: 'accessories',
    price: 999,
    originalPrice: 2800,
    inStock: true,
    image: '/images/products/Accessories/iron racket.webp',
    galleryImages: [],
    shortDescription: 'Enhance your game with our Table Tennis Iron Rackets, perfect for shadow training.',
    description: 'Enhance your game with our Table Tennis Iron Rackets, perfect for shadow training.\n\nTrain arm and wrist strength for table tennis.\n\nThese weighted rackets build strength and improve technique, making regular play feel effortless.',
    specifications: [],
    variations: [
      { id: '250g', name: '250 GRAM', price: 999 },
      { id: '500g', name: '500 GRAM', price: 1499 },
      { id: '700g', name: '700 GRAM', price: 1799 },
      { id: '1kg', name: '1 KG', price: 2800 }
    ]
  },
  {
    id: 'gs-table-cover',
    name: 'GS TABLE COVER',
    category: 'accessories',
    price: 1800,
    originalPrice: 2500,
    inStock: true,
    image: '/images/products/Accessories/GS TABLE COVER.webp',
    galleryImages: [],
    shortDescription: 'Waterproof cover for flat and standing tables',
    description: 'Fits flat and standing tables\nWaterproof material\nProtects against dust and scratches\nAvailable for all standard table sizes',
    specifications: []
  },
  {
    id: 'gs-arena-barrier',
    name: 'GS ARENA',
    category: 'arena',
    price: 2800,
    originalPrice: 3400,
    inStock: true,
    featured: true,
    image: '/images/products/arena/GS ARENA.webp',
    galleryImages: [],
    shortDescription: 'GS surrounds are used at major events to divide the courts.',
    description: 'GS surrounds are used at major events to divide the courts.\nThey are manufactured with metal frames that are PVC covered.\nCustomization Available According To Your Need',
    specifications: []
  },
  {
    id: 'gs-tt-flooring',
    name: 'GS TABLE TENNIS FLOORING',
    category: 'flooring',
    price: 250,
    originalPrice: 450,
    inStock: true,
    image: '/images/products/flooring/TABLE TENNIS FLOORING.webp',
    galleryImages: [],
    shortDescription: 'Shock-absorbing anti-skid matting · From ₹250 per sq ft',
    description: '4.5 mm thickness\nShock absorbing\nAnti-skid surface\nTear and abrasion resistant\nReinforced layer for dimensional stability\nPrice starts at ₹250 per sq ft',
    specifications: []
  }
];
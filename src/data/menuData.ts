export type MenuCategory = 'Burgers' | 'Shawarma' | 'Pratha' | 'Pizza' | 'Deals';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  image: string;
  price?: number;
  sizes?: {
    M: number;
    L: number;
  };
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: MenuCategory | 'Signature';
  caption: string;
  image: string;
}

export interface CartItem {
  cartKey: string;
  id: string;
  name: string;
  category: MenuCategory;
  size?: 'M' | 'L';
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface CustomerProfile {
  name: string;
  phone: string;
  address: string;
}

export const BUSINESS_INFO = {
  name: 'BIG BITE FASTFOOD',
  shortName: 'Big Bite',
  phoneDisplay: '0303-4920820',
  whatsappDisplay: '+92 303 4920820',
  whatsappNumber: '923034920820',
  address: 'Main Bazar, Sharaqpur Khurd, Kot Abdul Malik, Pakistan',
  hours: 'Daily · 12:00 PM – 2:00 AM',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_midnight_feast_1796471016188.jpg',
  burgers: '/src/assets/images/menu_zinger_burger_1796471017345.jpg',
  shawarma: '/src/assets/images/menu_shawarma_wrap_1796471016179.jpg',
  pratha: '/src/assets/images/menu_paratha_roll_1796471016984.jpg',
  pizza: '/src/assets/images/menu_crown_pizza_1796471017387.jpg',
  deals: '/src/assets/images/menu_loaded_fries_wings_1796471017841.jpg',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Burgers',
  'Shawarma',
  'Pratha',
  'Pizza',
  'Deals',
];

export const MENU_ITEMS: MenuItem[] = [
  // BURGERS
  {
    id: 'zinger-burger',
    name: 'Zinger Burger',
    category: 'Burgers',
    price: 280,
    description: 'Crispy golden fried chicken fillet with cheddar slice, iceberg lettuce, and signature garlic mayo.',
    image: IMAGES.burgers,
    featured: true,
  },
  {
    id: 'grill-burger',
    name: 'Grill Burger',
    category: 'Burgers',
    price: 350,
    description: 'Flame-grilled smoky fillet layered with melted cheese, caramelized onions, and house sauce.',
    image: IMAGES.burgers,
    featured: true,
  },
  {
    id: 'patty-burger',
    name: 'Patty Burger',
    category: 'Burgers',
    price: 250,
    description: 'Juicy seasoned chicken patty seared to perfection with fresh crisp greens and creamy dressing.',
    image: IMAGES.burgers,
  },
  {
    id: 'patty-special-burger',
    name: 'Patty Special Burger',
    category: 'Burgers',
    price: 350,
    description: 'Loaded specialty patty burger stacked with double cheese, rich smoky sauce, and crisp toppings.',
    image: IMAGES.burgers,
  },
  {
    id: 'shami-burger',
    name: 'Shami Burger',
    category: 'Burgers',
    price: 140,
    description: 'Classic toasted bun with spiced shami kabab, crisp onion rings, and tangy green chutney.',
    image: IMAGES.burgers,
  },
  {
    id: 'shami-double-anda-burger',
    name: 'Shami Double Anda Burger',
    category: 'Burgers',
    price: 180,
    description: 'Hearty spiced shami kabab topped with a double fried egg layer and fresh salad.',
    image: IMAGES.burgers,
  },
  {
    id: 'shami-gol-burger',
    name: 'Shami Gol Burger',
    category: 'Burgers',
    price: 150,
    description: 'Traditional round bun shami burger crafted with aromatic desi spices and house sauces.',
    image: IMAGES.burgers,
  },
  {
    id: 'chicken-shami-burger',
    name: 'Chicken Shami Burger',
    category: 'Burgers',
    price: 220,
    description: 'Tender shredded chicken shami patty served warm with crisp lettuce and special sauce.',
    image: IMAGES.burgers,
  },
  {
    id: 'chicken-shami-double-anda',
    name: 'Chicken Shami Double Anda',
    category: 'Burgers',
    price: 270,
    description: 'Rich chicken shami patty paired with a double egg fold and zesty signature dressing.',
    image: IMAGES.burgers,
  },

  // SHAWARMA
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    category: 'Shawarma',
    price: 220,
    description: 'Char-grilled spiced chicken strips wrapped in warm pita with pickled cucumbers and garlic tahini.',
    image: IMAGES.shawarma,
    featured: true,
  },
  {
    id: 'zinger-shawarma',
    name: 'Zinger Shawarma',
    category: 'Shawarma',
    price: 280,
    description: 'Crunchy zinger chicken strips folded into toasted pita with fiery mayo and crisp veggies.',
    image: IMAGES.shawarma,
  },

  // PRATHA
  {
    id: 'chicken-cheese-pratha-roll',
    name: 'Chicken Cheese Pratha Roll',
    category: 'Pratha',
    price: 300,
    description: 'Flaky golden paratha loaded with smoky tikka chicken, melted cheese pull, and mint sauce.',
    image: IMAGES.pratha,
    featured: true,
  },
  {
    id: 'zinger-pratha-roll',
    name: 'Zinger Pratha Roll',
    category: 'Pratha',
    price: 300,
    description: 'Crispy fried zinger strips wrapped inside a crisp butter-toasted paratha with signature dressing.',
    image: IMAGES.pratha,
  },

  // PIZZA
  {
    id: 'malai-boti-pizza',
    name: 'Malai Boti',
    category: 'Pizza',
    sizes: { M: 1100, L: 1500 },
    description: 'Creamy tender malai boti chicken chunks, mozzarella cheese, onions, and mild aromatic herbs.',
    image: IMAGES.pizza,
    featured: true,
  },
  {
    id: 'supreme-pizza',
    name: 'Supreme',
    category: 'Pizza',
    sizes: { M: 1200, L: 1500 },
    description: 'Loaded medley of seasoned chicken, bell peppers, black olives, mushrooms, and bubbling cheese.',
    image: IMAGES.pizza,
  },
  {
    id: 'crown-crust-pizza',
    name: 'Crown Crust',
    category: 'Pizza',
    sizes: { M: 1200, L: 1700 },
    description: 'Signature crown-shaped crust stuffed with creamy kabab bites, spicy chicken, and melted cheddar.',
    image: IMAGES.pizza,
    featured: true,
  },
  {
    id: 'kabab-crust-pizza',
    name: 'Kabab Crust',
    category: 'Pizza',
    sizes: { M: 1200, L: 1700 },
    description: 'Hand-stretched dough rimmed with seekh kabab and topped with rich tomato sauce and mozzarella.',
    image: IMAGES.pizza,
  },
  {
    id: 'signature-pizza',
    name: 'Signature',
    category: 'Pizza',
    sizes: { M: 1200, L: 1700 },
    description: 'Big Bite house specialty pizza finished with smoked chicken, jalapenos, and double cheese.',
    image: IMAGES.pizza,
  },

  // DEALS
  {
    id: 'deal-2-small-pizza',
    name: '2 Small Pizza Tikka & Fajita',
    category: 'Deals',
    price: 700,
    description: 'Duo of hot oven-baked Small Chicken Tikka & Chicken Fajita pizzas.',
    image: IMAGES.pizza,
    featured: true,
  },
  {
    id: 'deal-2-medium-pizza',
    name: '2 Medium Pizza Tikka & Fajita',
    category: 'Deals',
    price: 1400,
    description: 'Perfect sharing combo featuring two Medium Chicken Tikka & Chicken Fajita pizzas.',
    image: IMAGES.pizza,
  },
  {
    id: 'deal-2-large-pizza',
    name: '2 Large Pizza Tikka & Fajita',
    category: 'Deals',
    price: 2000,
    description: 'Grand feast combo with two full Large Chicken Tikka & Chicken Fajita pizzas.',
    image: IMAGES.pizza,
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    category: 'Deals',
    price: 500,
    description: 'Crispy golden fries smothered in melted cheese, spiced chicken chunks, jalapenos, and garlic sauce.',
    image: IMAGES.deals,
    featured: true,
  },
  {
    id: 'hot-wings-10pcs',
    name: 'Hot Wings 10 Pcs',
    category: 'Deals',
    price: 450,
    description: 'Ten crispy chicken wings glazed in fiery red spice blend served with cool dipping sauce.',
    image: IMAGES.deals,
  },
  {
    id: 'pizza-pratha',
    name: 'Pizza Pratha',
    category: 'Deals',
    price: 450,
    description: 'Crispy layered paratha stuffed pizza-style with spiced chicken, veggies, and molten mozzarella.',
    image: IMAGES.pratha,
  },
  {
    id: 'nuggets-10pcs',
    name: 'Nuggets 10 Pcs',
    category: 'Deals',
    price: 400,
    description: 'Ten golden crunchy tender chicken nuggets served piping hot with signature dip.',
    image: IMAGES.deals,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-midnight',
    title: 'The Midnight Feast Zinger',
    category: 'Signature',
    caption: 'Charcoal-bun crunch, melted cheddar, crispy fried onion straws, and bold house sauce.',
    image: IMAGES.hero,
  },
  {
    id: 'gal-burgers',
    title: 'Zinger & Double Grill Stack',
    category: 'Burgers',
    caption: 'Hand-breaded Zinger Burger Rs. 280 and smoky Grill Burger Rs. 350.',
    image: IMAGES.burgers,
  },
  {
    id: 'gal-pizza',
    title: 'Malai Boti & Crown Crust Pizza',
    category: 'Pizza',
    caption: 'Freshly stone-baked dough topped with smoky Malai Boti and stuffed Crown Crust.',
    image: IMAGES.pizza,
  },
  {
    id: 'gal-pratha',
    title: 'Chicken Cheese Pratha Roll',
    category: 'Pratha',
    caption: 'Golden flaky paratha packed with tender chicken, melted cheese, and mint chutney.',
    image: IMAGES.pratha,
  },
  {
    id: 'gal-shawarma',
    title: 'Charcoal Grilled Shawarma',
    category: 'Shawarma',
    caption: 'Chicken Shawarma Rs. 220 & Zinger Shawarma Rs. 280 wrapped hot to order.',
    image: IMAGES.shawarma,
  },
  {
    id: 'gal-deals',
    title: 'Loaded Fries, Hot Wings & Nuggets',
    category: 'Deals',
    caption: 'Late-night platters built for sharing in Sharaqpur Khurd.',
    image: IMAGES.deals,
  },
];

export function buildWhatsAppOrderUrl(
  cartItems: CartItem[] = [],
  customer?: Partial<CustomerProfile>,
  notes?: string
): string {
  const base = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;

  if (cartItems.length === 0) {
    const defaultMsg = [
      'Assalam-o-Alaikum *BIG BITE FASTFOOD*!',
      'I would like to place an order.',
      customer?.name ? `Name: ${customer.name}` : '',
      customer?.phone ? `Phone: ${customer.phone}` : '',
      customer?.address ? `Address: ${customer.address}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `${base}?text=${encodeURIComponent(defaultMsg)}`;
  }

  const total = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const lines = cartItems.map((item, idx) => {
    const sizeLabel = item.size ? ` (${item.size})` : '';
    const lineTotal = item.unitPrice * item.quantity;
    return `${idx + 1}. ${item.name}${sizeLabel} x ${item.quantity} = Rs. ${lineTotal}`;
  });

  const messageParts = [
    'Assalam-o-Alaikum *BIG BITE FASTFOOD*!',
    'New Order Request:',
    '',
    ...lines,
    '',
    `*Total Amount: Rs. ${total}*`,
  ];

  if (customer?.name) messageParts.push(`Customer: ${customer.name}`);
  if (customer?.phone) messageParts.push(`Phone: ${customer.phone}`);
  if (customer?.address) messageParts.push(`Address: ${customer.address}`);
  if (notes?.trim()) messageParts.push(`Notes: ${notes.trim()}`);

  return `${base}?text=${encodeURIComponent(messageParts.join('\n'))}`;
}

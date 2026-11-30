export const CATERING_LOCATIONS = [
  'ANNACHIKADAI — Fremont',
  'ANNACHIKADAI — Pleasanton',
  'ANNACHIKADAI — Chennai Central',
  'ANNACHIKADAI — T. Nagar Flagship',
  'ANNACHIKADAI — Madurai Heritage',
];

export const CATERING_CATEGORIES = [
  { id: 'all', name: 'All Dishes' },
  { id: 'starters', name: 'Starters & Fries' },
  { id: 'biryani', name: 'Seeraga Samba Biryani' },
  { id: 'curries', name: 'Curries & Kurma' },
  { id: 'parotta', name: 'Parotta & Breads' },
  { id: 'desserts', name: 'Sweets & Desserts' },
];

export const CATERING_STYLE_OPTIONS = [
  'All Styles',
  'Veg Only',
  'Non-Veg Only',
  'Spicy',
  "Chef's Signature",
  'Top Seller',
  'Dessert',
];

export const CATERING_CLIENTS = [
  {
    id: 'cli-1',
    name: 'Priya Sundaram',
    phone: '+1 (408) 789-2140',
    email: 'priya.sundaram@gmail.com',
    defaultAddress: 'Villa Montalvo Banquet Hall, Saratoga, CA',
  },
  {
    id: 'cli-2',
    name: 'Paolo Maldini',
    phone: '+1 (510) 642-8819',
    email: 'paolo.maldini@bayevents.com',
    defaultAddress: 'Fremont Central Park Pavilion, Fremont, CA',
  },
  {
    id: 'cli-3',
    name: 'Aravind Krishnan',
    phone: '+1 (925) 418-5520',
    email: 'aravind.krishnan@outlook.com',
    defaultAddress: 'Palm Event Center, Pleasanton, CA',
  },
  {
    id: 'cli-4',
    name: 'Meenakshi Sundaram',
    phone: '+1 (408) 334-9012',
    email: 'meenakshi.s@yahoo.com',
    defaultAddress: 'Saratoga Foothill Club, Saratoga, CA',
  },
  {
    id: 'cli-5',
    name: 'Walk-in Client',
    phone: '+1 (408) 555-0100',
    email: 'frontdesk@annachikadai.com',
    defaultAddress: 'Counter Pickup',
  },
];

export const CATERING_DISHES = [
  {
    id: 'cat-dish-1',
    name: 'Chettinad Chicken 65 (Boneless)',
    category: 'Starters & Fries',
    dietary: 'Non-Veg',
    tags: ['Top Seller', 'Spicy'],
    description:
      'Marinated overnight in crushed peppercorns, Guntur red chilies & curry leaves.',
    image: '/images/kozhi-sukka.jpg',
    trays: [
      { id: 'q', label: '1/4 TRAY', unitName: 'Quarter tray', price: 45.0, capacity: '5–7 Guests' },
      { id: 'h', label: '1/2 TRAY', unitName: 'Half tray', price: 85.0, capacity: '10–12 Guests' },
      { id: 'tq', label: '3/4 TRAY', unitName: 'Three quarter tray', price: 130.0, capacity: '15–18 Guests' },
      { id: 'f', label: 'FULL TRAY', unitName: 'Full tray', price: 160.0, capacity: '22–25 Guests' },
    ],
  },
  {
    id: 'cat-dish-2',
    name: 'Dindigul Thalappakatti Style Mutton Biryani',
    category: 'Seeraga Samba Biryani',
    dietary: 'Non-Veg',
    tags: ["Chef's Signature"],
    description:
      'Short grain tiny Seeraga Samba rice slow dum-cooked with tender baby goat pieces.',
    image: '/images/mutton-biryani.jpg',
    trays: [
      { id: 'q', label: '1/4 TRAY', unitName: 'Quarter tray', price: 55.0, capacity: '5–7 Guests' },
      { id: 'h', label: '1/2 TRAY', unitName: 'Half tray', price: 105.0, capacity: '10–12 Guests' },
      { id: 'tq', label: '3/4 TRAY', unitName: 'Three quarter tray', price: 150.0, capacity: '15–18 Guests' },
      { id: 'f', label: 'FULL TRAY', unitName: 'Full tray', price: 180.0, capacity: '22–25 Guests' },
    ],
  },
  {
    id: 'cat-dish-3',
    name: 'Paneer Tikka Makhani Gravy',
    category: 'Curries & Kurma',
    dietary: 'Veg',
    tags: ['100% Pure Veg'],
    description:
      'Tandoor charred cottage cheese cubes folded in velvet cashew-tomato satin sauce.',
    image: '/images/paneer-makhani.jpg',
    trays: [
      { id: 'q', label: '1/4 TRAY', unitName: 'Quarter tray', price: 38.0, capacity: '5–7 Guests' },
      { id: 'h', label: '1/2 TRAY', unitName: 'Half tray', price: 72.0, capacity: '10–12 Guests' },
      { id: 'tq', label: '3/4 TRAY', unitName: 'Three quarter tray', price: 110.0, capacity: '15–18 Guests' },
      { id: 'f', label: 'FULL TRAY', unitName: 'Full tray', price: 140.0, capacity: '22–25 Guests' },
    ],
  },
  {
    id: 'cat-dish-4',
    name: 'Royal Gulab Jamun (Khoya Ghee)',
    category: 'Sweets & Desserts',
    dietary: 'Veg',
    tags: ['Dessert'],
    description:
      'Slow fried Mawa dumplings dipped in saffron cardamom scented warm syrup.',
    image: '/images/gulab-jamun.jpg',
    trays: [
      { id: 'q', label: '1/4 TRAY', unitName: 'Quarter tray', price: 40.0, capacity: '25 Pcs' },
      { id: 'h', label: '1/2 TRAY', unitName: 'Half tray', price: 75.0, capacity: '50 Pcs' },
      { id: 'tq', label: '3/4 TRAY', unitName: 'Three quarter tray', price: 105.0, capacity: '75 Pcs' },
      { id: 'f', label: 'FULL TRAY', unitName: 'Full tray', price: 135.0, capacity: '100 Pcs' },
    ],
  },
  {
    id: 'cat-dish-5',
    name: 'Chilly Idly Fusion Crunch',
    category: 'Starters & Fries',
    dietary: 'Veg',
    tags: ['Top Seller', '100% Pure Veg'],
    description:
      'Crisp mini steamed idly tossed with bell peppers, curry leaves & roasted chili glaze.',
    image: '/images/chilly-idly.jpg',
    trays: [
      { id: 'q', label: '1/4 TRAY', unitName: 'Quarter tray', price: 34.0, capacity: '6–8 Guests' },
      { id: 'h', label: '1/2 TRAY', unitName: 'Half tray', price: 65.0, capacity: '12–15 Guests' },
      { id: 'tq', label: '3/4 TRAY', unitName: 'Three quarter tray', price: 95.0, capacity: '18–22 Guests' },
      { id: 'f', label: 'FULL TRAY', unitName: 'Full tray', price: 120.0, capacity: '25–30 Guests' },
    ],
  },
  {
    id: 'cat-dish-6',
    name: 'Madurai Bun Parotta & Mutton Salna',
    category: 'Parotta & Breads',
    dietary: 'Non-Veg',
    tags: ["Chef's Signature"],
    description:
      'Layered flaky Madurai bun parottas paired with slow-simmered bone-in mutton salna.',
    image: '/images/kizhi-parotta.jpg',
    trays: [
      { id: 'q', label: '1/4 TRAY', unitName: 'Quarter tray', price: 42.0, capacity: '12 Pcs' },
      { id: 'h', label: '1/2 TRAY', unitName: 'Half tray', price: 80.0, capacity: '25 Pcs' },
      { id: 'tq', label: '3/4 TRAY', unitName: 'Three quarter tray', price: 118.0, capacity: '38 Pcs' },
      { id: 'f', label: 'FULL TRAY', unitName: 'Full tray', price: 152.0, capacity: '50 Pcs' },
    ],
  },
  {
    id: 'cat-dish-7',
    name: 'Chettinad Vegetable Biryani (Seeraga Samba)',
    category: 'Seeraga Samba Biryani',
    dietary: 'Veg',
    tags: ['100% Pure Veg'],
    description:
      'Aromatic short-grain Seeraga Samba rice cooked with garden vegetables, mint & cashews.',
    image: '/images/virundhu-thali.jpg',
    trays: [
      { id: 'q', label: '1/4 TRAY', unitName: 'Quarter tray', price: 38.0, capacity: '5–7 Guests' },
      { id: 'h', label: '1/2 TRAY', unitName: 'Half tray', price: 72.0, capacity: '10–12 Guests' },
      { id: 'tq', label: '3/4 TRAY', unitName: 'Three quarter tray', price: 108.0, capacity: '15–18 Guests' },
      { id: 'f', label: 'FULL TRAY', unitName: 'Full tray', price: 138.0, capacity: '22–25 Guests' },
    ],
  },
  {
    id: 'cat-dish-8',
    name: 'Karaikudi Pepper Rasam & Appalam Service',
    category: 'Curries & Kurma',
    dietary: 'Veg',
    tags: ['100% Pure Veg', 'Spicy'],
    description:
      'Traditional Tellicherry pepper and roasted garlic tamarind broth served with crisp appalam.',
    image: '/images/rasam.jpg',
    trays: [
      { id: 'q', label: '1/4 TRAY', unitName: 'Quarter tray', price: 28.0, capacity: '8–10 Guests' },
      { id: 'h', label: '1/2 TRAY', unitName: 'Half tray', price: 52.0, capacity: '16–20 Guests' },
      { id: 'tq', label: '3/4 TRAY', unitName: 'Three quarter tray', price: 76.0, capacity: '24–28 Guests' },
      { id: 'f', label: 'FULL TRAY', unitName: 'Full tray', price: 96.0, capacity: '32–36 Guests' },
    ],
  },
];

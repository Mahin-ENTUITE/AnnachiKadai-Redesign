export const BRANCHES = [
  { id: 'chennai-central', brand: 'Annachi Kadai', location: 'Chennai Central', code: 'CHN-01' },
  { id: 't-nagar', brand: 'Annachi Kadai', location: 'T. Nagar Flagship', code: 'CHN-02' },
  { id: 'madurai', brand: 'Annachi Kadai', location: 'Madurai Heritage', code: 'MDU-01' },
  { id: 'coimbatore', brand: 'Annachi Kadai', location: 'Coimbatore Race Course', code: 'CBE-01' },
];

export const NAV_SECTIONS = [
  {
    label: 'CORE OPERATIONS',
    items: [
      { id: 'overview', label: 'Overview', icon: 'overview' },
      { id: 'menu', label: 'Menu', icon: 'menu' },
      {
        id: 'orders',
        label: 'Order Management',
        icon: 'orders',
        children: [
          { id: 'orders-list', label: 'Orders' },
          { id: 'orders-bills', label: 'Bills' },
          { id: 'orders-catering', label: 'Catering Order' },
        ],
      },
    ],
  },
  {
    label: 'WORKFORCE & FINANCE',
    items: [
      { id: 'employees', label: 'Employee Management', icon: 'employees' },
      { id: 'leave', label: 'Leave Management', icon: 'leave' },
      { id: 'payroll', label: 'Payroll', icon: 'payroll' },
    ],
  },
  {
    label: 'SYSTEM',
    items: [
      { id: 'reports', label: 'Reports', icon: 'reports' },
      { id: 'admin', label: 'Administration', icon: 'admin' },
    ],
  },
  {
    label: 'FONT COMPARISON',
    items: [
      { id: 'font-playfair', label: 'Sample: Playfair Display', icon: 'font' },
    ],
  },
];

export const INITIAL_CATEGORIES = [
  { id: 'soup', name: 'Soup', codePrefix: 'SOU', targetCount: 8, order: 0, printed: true, description: 'Traditional pepper broths & spiced herbal rasams' },
  { id: 'veg-starters', name: 'Veg Starters', codePrefix: 'VGS', targetCount: 16, order: 1, printed: true, description: 'Crispy tawa fries, bondas, and fusion starters' },
  { id: 'non-veg-starters', name: 'Non-Veg Starters', codePrefix: 'NVS', targetCount: 22, order: 2, printed: true, description: 'Chettinad sukka, varuval, and dry pepper roasts' },
  { id: 'parotta-lovers', name: 'Parotta Lovers', codePrefix: 'PAR', targetCount: 9, order: 3, printed: true, description: 'Flaky Madurai bun parotta, kizhi, and kothu specials' },
  { id: 'thali-meals', name: 'Thali (Meals)', codePrefix: 'THL', targetCount: 6, order: 4, printed: true, description: 'Banana leaf virundhu and regional meal platters' },
  { id: 'biryani-pulao', name: 'Biryani & Pulao', codePrefix: 'BIR', targetCount: 12, order: 5, printed: true, description: 'Seeraga samba dum biryanis & fragrant pulaos' },
  { id: 'tiffin-dosai', name: 'Tiffin & Dosai', codePrefix: 'TIF', targetCount: 14, order: 6, printed: true, description: 'Ghee roasts, kal dosai, idiyappam & appam' },
  { id: 'chettinad-curries', name: 'Chettinad Curries', codePrefix: 'CHY', targetCount: 10, order: 7, printed: true, description: 'Stone-ground masala gravies & earthen pot curries' },
  { id: 'kuzhambu-gravies', name: 'Kuzhambu & Gravies', codePrefix: 'KUZ', targetCount: 7, order: 8, printed: true, description: 'Kara kuzhambu, vatha kuzhambu & meen kuzhambu' },
  { id: 'seafood-specials', name: 'Seafood Specials', codePrefix: 'SEA', targetCount: 6, order: 9, printed: true, description: 'Rameswaram catch vanjaram, prawns & crab masala' },
  { id: 'mutton-heritage', name: 'Mutton Heritage', codePrefix: 'MUT', targetCount: 5, order: 10, printed: true, description: 'Slow-braised goat specialties from Karaikudi' },
  { id: 'chicken-classics', name: 'Chicken Classics', codePrefix: 'CHK', targetCount: 5, order: 11, printed: true, description: 'Nattu kozhi & heritage roast preparations' },
  { id: 'egg-specials', name: 'Egg Specials', codePrefix: 'EGG', targetCount: 4, order: 12, printed: true, description: 'Kalakki, omelette & masala egg roasts' },
  { id: 'rice-variety', name: 'Rice & Variety Rice', codePrefix: 'RIC', targetCount: 4, order: 13, printed: true, description: 'Curd rice, temple puliyodharai & tomato sadam' },
  { id: 'bread-rotis', name: 'Bread & Rotis', codePrefix: 'BRD', targetCount: 3, order: 14, printed: true, description: 'Veechu parotta, chapathi & tandoori rotis' },
  { id: 'accompaniments', name: 'Accompaniments', codePrefix: 'ACC', targetCount: 2, order: 15, printed: true, description: 'Salna, raita & crispy appalam baskets' },
  { id: 'chutneys-podis', name: 'Chutneys & Podis', codePrefix: 'CHU', targetCount: 2, order: 16, printed: true, description: 'Idli milagai podi with gingelly oil & kara chutney' },
  { id: 'desserts-payasam', name: 'Desserts & Payasam', codePrefix: 'DES', targetCount: 3, order: 17, printed: true, description: 'Elaneer payasam, kavuni arisi & halwa' },
  { id: 'beverages', name: 'Filter Coffee & Beverages', codePrefix: 'BEV', targetCount: 2, order: 18, printed: true, description: 'Kumbakonam degree filter coffee & jigarthanda' },
  { id: 'combos', name: 'Combos & Family Packs', codePrefix: 'CMB', targetCount: 1, order: 19, printed: true, description: 'Family dining bundles & Sunday feast buckets' },
  { id: 'festive', name: 'Festive Specials', codePrefix: 'FES', targetCount: 1, order: 20, printed: true, description: 'Seasonal Pongal & Deepavali heritage plates' },
];

export const MENU_OPTIONS = ['Dining Menu', 'Takeaway Menu', 'Delivery Menu', 'All Menus'];
export const CHANNEL_OPTIONS = ['All Channels', 'POS Counter', 'Swiggy / Zomato', 'QR Table Order'];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Pottalam (Kizhi) Parotta marked Out of Stock',
    detail: 'Kitchen pass depleted at 4:25 PM • Dining POS synced',
    time: '12m ago',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Dinner Rush Pricing Sheet Activated',
    detail: 'Standard (Dine-In) • GST 5% Included across 138 live items',
    time: '1h ago',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Madurai Heritage branch updated 2 recipes',
    detail: 'Nattu Kozhi Rasam & Kari Dosai synced to Cloud Engine v3.4',
    time: '3h ago',
    unread: true,
  },
];

const HERO_DISHES = [
  {
    id: 'dish-001',
    code: 'SOU-01',
    name: 'Rasam (Heritage Pepper Broth)',
    subtitle: 'Hot Cup',
    section: 'Soup',
    portion: '12 oz',
    dietary: 'Veg',
    priceInr: 90.0,
    priceUsd: 4.99,
    status: 'Active on Menu',
    outOfStock: false,
    image: '/images/rasam.jpg',
    ingredients: 'Black pepper, roasted cumin, tamarind, curry leaves, garlic, coriander',
    menus: ['Dining Menu', 'Takeaway Menu', 'Delivery Menu'],
    channels: ['POS Counter', 'Swiggy / Zomato', 'QR Table Order'],
    spiceLevel: 'Medium',
  },
  {
    id: 'dish-002',
    code: 'VGS-01',
    name: 'Chilly Idly Fusion Crunch',
    subtitle: 'Signature',
    section: 'Veg Starters',
    portion: '6 pcs',
    dietary: 'Veg',
    priceInr: 180.0,
    priceUsd: 10.99,
    status: 'Active on Menu',
    outOfStock: false,
    image: '/images/chilly-idly.jpg',
    ingredients: 'Steamed mini idly, bell peppers, red chili paste, curry leaves, caramelized onion',
    menus: ['Dining Menu', 'Takeaway Menu', 'Delivery Menu'],
    channels: ['POS Counter', 'Swiggy / Zomato', 'QR Table Order'],
    spiceLevel: 'Medium',
  },
  {
    id: 'dish-003',
    code: 'NVS-01',
    name: 'Chettinad Kozhi Sukka (Spiced Dry)',
    subtitle: 'Spicy Level 3',
    section: 'Non-Veg Starters',
    portion: '250 grams',
    dietary: 'Non-Veg',
    priceInr: 280.0,
    priceUsd: 14.99,
    status: 'Active on Menu',
    outOfStock: false,
    image: '/images/kozhi-sukka.jpg',
    ingredients: 'Country chicken, shallots, kalpasi, star anise, Tellicherry pepper, curry leaves',
    menus: ['Dining Menu', 'Takeaway Menu', 'Delivery Menu'],
    channels: ['POS Counter', 'Swiggy / Zomato', 'QR Table Order'],
    spiceLevel: 'Hot',
  },
  {
    id: 'dish-004',
    code: 'PAR-01',
    name: 'Pottalam (Kizhi) Parotta',
    subtitle: 'Banana Leaf Wrap',
    section: 'Parotta Lovers',
    portion: '1 Parcel Pack',
    dietary: 'Non-Veg',
    priceInr: 220.0,
    priceUsd: 12.5,
    status: 'Hidden (Sold Out)',
    outOfStock: true,
    image: '/images/kizhi-parotta.jpg',
    ingredients: 'Flaky maida parotta, chicken salna, roasted egg, banana leaf steam parcel',
    menus: ['Dining Menu', 'Takeaway Menu'],
    channels: ['POS Counter', 'QR Table Order'],
    spiceLevel: 'Medium',
  },
  {
    id: 'dish-005',
    code: 'THL-01',
    name: 'Vaazhai Ilai Virundhu (Full Royal Feast)',
    subtitle: 'Grand Dine-in Only',
    section: 'Thali (Meals)',
    portion: 'Unlimited Feast',
    dietary: 'Veg',
    priceInr: 320.0,
    priceUsd: 16.0,
    status: 'Active on Menu',
    outOfStock: false,
    image: '/images/virundhu-thali.jpg',
    ingredients: 'Ponni rice, sambar, vatha kuzhambu, rasam, kootu, poriyal, appalam, payasam',
    menus: ['Dining Menu'],
    channels: ['POS Counter', 'QR Table Order'],
    spiceLevel: 'Mild',
  },
];

// Curated authentic South Indian / Chettinad dish templates per category
const CATEGORY_DISH_TEMPLATES = {
  'Soup': [
    ['Nattu Kozhi Milagu Rasam', 'Immunity Broth', '12 oz', 'Non-Veg', 135, 6.5, 'rasam'],
    ['Elumbu Roast Clear Soup', 'Slow Simmered', '12 oz', 'Non-Veg', 150, 7.25, 'rasam'],
    ['Thakkali Garlic Rasam', 'Homestyle Tangy', '12 oz', 'Veg', 85, 4.5, 'rasam'],
    ['Drumstick & Lentil Shorba', 'House Special', '12 oz', 'Veg', 95, 5.25, 'rasam'],
    ['Attukal Paya Broth', 'Chef Recommended', '14 oz', 'Non-Veg', 180, 8.99, 'kozhi-sukka'],
    ['Karuveppilai Herbal Broth', 'Curry Leaf Infusion', '10 oz', 'Veg', 90, 4.99, 'rasam'],
    ['Chettinad Crab Pepper Soup', 'Coastal Spicy', '12 oz', 'Non-Veg', 195, 9.5, 'rasam'],
  ],
  'Veg Starters': [
    ['Gobi 65 (Madurai Style)', 'Crispy Classic', '200 grams', 'Veg', 165, 8.99, 'chilly-idly'],
    ['Paneer Milagu Varuval', 'Pepper Tossed', '200 grams', 'Veg', 235, 11.99, 'chilly-idly'],
    ['Vazhaipoo Vadai (Banana Blossom)', '4 pcs Basket', '4 pcs', 'Veg', 120, 6.49, 'chilly-idly'],
    ['Karaikudi Mushroom Pepper Fry', 'Spicy Level 2', '220 grams', 'Veg', 210, 10.49, 'kozhi-sukka'],
    ['Poondu Milagu Baby Potato', 'Roasted Garlic', '200 grams', 'Veg', 160, 8.49, 'chilly-idly'],
    ['Chettinad Paneer Tikka', 'Charcoal Grill', '6 pcs', 'Veg', 250, 12.49, 'chilly-idly'],
    ['Kuzhi Paniyaram (Kara Masala)', 'Served with 2 Chutneys', '8 pcs', 'Veg', 130, 6.99, 'chilly-idly'],
    ['Urad Dal Medhu Vadai Trio', 'Crispy Golden', '3 pcs', 'Veg', 110, 5.99, 'chilly-idly'],
    ['Keerai Masala Vadai', 'Evening Crunch', '4 pcs', 'Veg', 115, 5.99, 'chilly-idly'],
    ['Baby Corn Golden 65', 'Crispy Batter', '200 grams', 'Veg', 175, 8.99, 'chilly-idly'],
    ['Tawa Masala Sweet Corn', 'Curry Leaf Butter', '180 grams', 'Veg', 145, 7.49, 'chilly-idly'],
    ['Kovakkai Crispy Fry', 'Heritage Crunch', '180 grams', 'Veg', 155, 7.99, 'chilly-idly'],
    ['Kothu Parotta Veg Mini Bowl', 'Tawa Chopped', '1 Bowl', 'Veg', 170, 8.49, 'kizhi-parotta'],
    ['Nethili Style Crispy Lotus Stem', 'Chef Fusion', '180 grams', 'Veg', 195, 9.99, 'chilly-idly'],
    ['Chettinad Jackfruit Sukka', 'Plant-Based Roast', '220 grams', 'Veg', 225, 11.49, 'kozhi-sukka'],
  ],
  'Non-Veg Starters': [
    ['Karaikudi Mutton Chukka', 'Slow Roasted Dry', '250 grams', 'Non-Veg', 360, 17.99, 'kozhi-sukka'],
    ['Chicken 65 (Boneless Heritage)', 'Curry Leaf Crunch', '220 grams', 'Non-Veg', 260, 13.49, 'kozhi-sukka'],
    ['Nattu Kozhi Milagu Varuval', 'Country Chicken', '250 grams', 'Non-Veg', 310, 15.99, 'kozhi-sukka'],
    ['Mutton Kola Urundai', 'Spiced Meatballs', '5 pcs', 'Non-Veg', 290, 14.99, 'kozhi-sukka'],
    ['Eral Thokku Roast (Prawns)', 'Gingelly Oil Roast', '200 grams', 'Non-Veg', 350, 17.49, 'kozhi-sukka'],
    ['Vanjaram Fish Tawa Fry', 'Seer Fish Steak', '1 Thick Slice', 'Non-Veg', 340, 16.99, 'kozhi-sukka'],
    ['Nethili Meen Varuval', 'Crispy Anchovies', '200 grams', 'Non-Veg', 250, 12.99, 'kozhi-sukka'],
    ['Madurai Chicken Chinthamani', 'Red Chili & Shallots', '250 grams', 'Non-Veg', 290, 14.49, 'kozhi-sukka'],
    ['Pallipalayam Chicken Dry', 'Coconut Bite Roast', '250 grams', 'Non-Veg', 295, 14.99, 'kozhi-sukka'],
    ['Mutton Brain Pepper Fry', 'Weekend Delicacy', '1 Portion', 'Non-Veg', 320, 15.99, 'kozhi-sukka'],
    ['Chettinad Crab Lollipop', 'Spiced Claw Fry', '4 pcs', 'Non-Veg', 340, 16.99, 'kozhi-sukka'],
    ['Karuveppilai Chicken Wings', 'Dark Pepper Glaze', '6 pcs', 'Non-Veg', 240, 11.99, 'kozhi-sukka'],
    ['Mutton Liver Milagu Roast', 'Iron Skillet Fry', '220 grams', 'Non-Veg', 280, 13.99, 'kozhi-sukka'],
    ['Sura Puttu (Shark Scramble)', 'Coastal Heritage', '220 grams', 'Non-Veg', 310, 15.49, 'kozhi-sukka'],
    ['Kozhi Pichu Potta Fry', 'Shredded Tawa Chicken', '220 grams', 'Non-Veg', 275, 13.99, 'kozhi-sukka'],
    ['Kaadai 65 (Crispy Quail)', 'Whole Spiced Quail', '2 pcs', 'Non-Veg', 270, 13.49, 'kozhi-sukka'],
    ['Apollo Fish Chettinad Twist', 'Boneless Cubes', '220 grams', 'Non-Veg', 315, 15.99, 'kozhi-sukka'],
    ['Mutton Nalli Pepper Roast', 'Marrow Bone Dry', '2 pcs', 'Non-Veg', 390, 18.99, 'kozhi-sukka'],
    ['Prawn 65 (Golden Crunch)', 'Tandoor Spice Dust', '200 grams', 'Non-Veg', 330, 16.49, 'kozhi-sukka'],
    ['Chicken Lollipop Masala', 'Indo-Chettinad', '6 pcs', 'Non-Veg', 255, 12.99, 'kozhi-sukka'],
    ['Squid Rings Pepper Masala', 'Coastal Tawa', '200 grams', 'Non-Veg', 310, 15.49, 'kozhi-sukka'],
  ],
  'Parotta Lovers': [
    ['Madurai Bun Parotta (2 pcs)', 'Served with Mutton Salna', '2 pcs', 'Non-Veg', 140, 7.49, 'kizhi-parotta'],
    ['Mutton Kothu Parotta', 'Tawa Minced Rhythm', '1 Full Plate', 'Non-Veg', 270, 13.99, 'kizhi-parotta'],
    ['Chicken Kothu Parotta', 'Iron Griddle Special', '1 Full Plate', 'Non-Veg', 240, 12.49, 'kizhi-parotta'],
    ['Egg Kothu Parotta', 'Street Style Classic', '1 Full Plate', 'Non-Veg', 180, 9.49, 'kizhi-parotta'],
    ['Nool Parotta (Thread Flaky)', 'With Veg Kurma', '2 pcs', 'Veg', 125, 6.49, 'kizhi-parotta'],
    ['Ceylon Egg Stuffed Parotta', 'Crispy Folded Square', '1 Large Pc', 'Non-Veg', 165, 8.49, 'kizhi-parotta'],
    ['Veg Kothu Parotta', 'With Mushroom Salna', '1 Full Plate', 'Veg', 160, 7.99, 'kizhi-parotta'],
    ['Chilli Parotta (Tawa Tossed)', 'Spicy Onion & Capsicum', '1 Bowl', 'Veg', 175, 8.99, 'kizhi-parotta'],
  ],
  'Thali (Meals)': [
    ['Annachi Non-Veg Virundhu', 'Mutton, Chicken & Fish', '1 Royal Platter', 'Non-Veg', 450, 21.99, 'virundhu-thali'],
    ['Executive Mini Veg Meals', 'Quick Lunch Thali', '1 Set', 'Veg', 210, 10.99, 'virundhu-thali'],
    ['Chettinad Chicken Banana Leaf Meal', 'With Kozhi Kuzhambu', '1 Full Meal', 'Non-Veg', 360, 17.99, 'virundhu-thali'],
    ['Karaikudi Mutton Leaf Meal', 'With Nalli Kuzhambu', '1 Full Meal', 'Non-Veg', 420, 20.99, 'virundhu-thali'],
    ['Coastal Meen Kuzhambu Meals', 'With Vanjaram Fry', '1 Full Meal', 'Non-Veg', 410, 19.99, 'virundhu-thali'],
  ],
  'Biryani & Pulao': [
    ['Seeraga Samba Mutton Biryani', 'Dindigul Dum Style', '450 grams', 'Non-Veg', 370, 18.49, 'virundhu-thali'],
    ['Seeraga Samba Chicken Biryani', 'Wood-Fired Aroma', '450 grams', 'Non-Veg', 290, 14.99, 'virundhu-thali'],
    ['Nattu Kozhi Dum Biryani', 'Country Chicken Special', '450 grams', 'Non-Veg', 330, 16.49, 'virundhu-thali'],
    ['Chettinad Prawn Biryani', 'Short-Grain Spice', '450 grams', 'Non-Veg', 360, 17.99, 'virundhu-thali'],
    ['Ambur Egg Biryani', '2 Boiled Eggs + Raita', '400 grams', 'Non-Veg', 230, 11.49, 'virundhu-thali'],
    ['Kongunadu Mushroom Biryani', 'Seeraga Samba Rice', '400 grams', 'Veg', 220, 10.99, 'virundhu-thali'],
    ['Paneer Subzi Dum Biryani', 'Mint & Cashew', '400 grams', 'Veg', 240, 11.99, 'virundhu-thali'],
    ['Kuska (Spiced Biryani Rice)', 'Served with Salna', '350 grams', 'Veg', 165, 8.49, 'virundhu-thali'],
    ['Ghee Cashew Veg Pulao', 'Mild Aromatic', '350 grams', 'Veg', 195, 9.99, 'virundhu-thali'],
    ['Mutton Keema Biryani', 'Minced Goat Dum', '450 grams', 'Non-Veg', 390, 19.49, 'virundhu-thali'],
    ['Chicken 65 Biryani Combo', 'Topped with Crispy 65', '450 grams', 'Non-Veg', 320, 15.99, 'virundhu-thali'],
    ['Bamboo Mutton Biryani', 'Smoked Leaf Infusion', '450 grams', 'Non-Veg', 410, 19.99, 'virundhu-thali'],
  ],
  'Tiffin & Dosai': [
    ['Ghee Roast Masala Dosai', 'Golden Crispy Cone', '1 Large Pc', 'Veg', 150, 7.99, 'chilly-idly'],
    ['Madurai Kari Dosai (Mutton)', '3-Layer Thick Uttapam', '1 Large Pc', 'Non-Veg', 280, 13.99, 'kizhi-parotta'],
    ['Chicken Kari Dosai', 'Minced Roast Topped', '1 Large Pc', 'Non-Veg', 240, 11.99, 'kizhi-parotta'],
    ['Mallipoo Idly (3 pcs)', 'Jasmine Soft Steamed', '3 pcs', 'Veg', 85, 4.49, 'chilly-idly'],
    ['Podi Ghee Mini Idly', '14 Pieces Drenched', '14 pcs', 'Veg', 145, 7.49, 'chilly-idly'],
    ['Kal Dosai (2 pcs) + Vadacurry', 'Soft Sponge Style', '2 pcs', 'Veg', 135, 6.99, 'chilly-idly'],
    ['Appam with Coconut Milk', 'Lacy Edges Hopper', '2 pcs', 'Veg', 130, 6.49, 'chilly-idly'],
    ['Idiyappam with Mutton Paya', 'String Hoppers Set', '3 pcs', 'Non-Veg', 245, 12.49, 'kizhi-parotta'],
    ['Ven Pongal with Ghee Cashew', 'Morning Classic', '1 Bowl', 'Veg', 120, 5.99, 'virundhu-thali'],
    ['Rava Onion Podi Dosai', 'Lacy Semolina Crisp', '1 Large Pc', 'Veg', 155, 7.99, 'chilly-idly'],
    ['Egg Veechu & Kal Dosai', 'Evening Tiffin', '2 pcs', 'Non-Veg', 165, 8.49, 'kizhi-parotta'],
    ['Pesarattu Upma Dosai', 'Green Gram Protein', '1 Large Pc', 'Veg', 145, 7.49, 'chilly-idly'],
    ['Kambu Millet Dosai', 'Pearl Millet Heritage', '2 pcs', 'Veg', 140, 6.99, 'chilly-idly'],
    ['Onion Uthappam (Thick)', 'Caramelized Toppings', '1 Large Pc', 'Veg', 140, 6.99, 'chilly-idly'],
  ],
  'Chettinad Curries': [
    ['Chettinad Kozhi Masala', 'Stone-Ground Gravy', '300 grams', 'Non-Veg', 285, 14.49, 'kozhi-sukka'],
    ['Karaikudi Mutton Kuzhambu', 'Rich Coconut Gravy', '300 grams', 'Non-Veg', 365, 17.99, 'kozhi-sukka'],
    ['Nattu Kozhi Kulambu', 'Village Style Curry', '300 grams', 'Non-Veg', 310, 15.49, 'kozhi-sukka'],
    ['Paneer Chettinad Masala', 'Roasted Spice Gravy', '280 grams', 'Veg', 245, 12.49, 'chilly-idly'],
    ['Mushroom Pepper Masala', 'Rich Gravy Bowl', '280 grams', 'Veg', 225, 11.49, 'kozhi-sukka'],
    ['Mutton Attukal Paya', 'Overnight Trotter Curry', '350 grams', 'Non-Veg', 340, 16.99, 'kozhi-sukka'],
    ['Ennai Kathirikai Curry', 'Stuffed Baby Brinjal', '250 grams', 'Veg', 195, 9.99, 'kozhi-sukka'],
    ['Egg Chettinad Masala', '2 Boiled Eggs Gravy', '250 grams', 'Non-Veg', 190, 9.49, 'kozhi-sukka'],
    ['Chicken Varutha Curry', 'Roasted Coriander Base', '300 grams', 'Non-Veg', 295, 14.99, 'kozhi-sukka'],
    ['Urulai Pattani Kurma', 'Cashew Coconut Base', '280 grams', 'Veg', 185, 9.49, 'virundhu-thali'],
  ],
  'Kuzhambu & Gravies': [
    ['Vatha Kuzhambu (Manathakkali)', 'Sun-Dried Berry Tang', '250 ml', 'Veg', 140, 6.99, 'rasam'],
    ['Poondu Kara Kuzhambu', 'Roasted Garlic Gravy', '250 ml', 'Veg', 145, 7.49, 'rasam'],
    ['Meen Kuzhambu (Vanjaram)', 'Earthen Pot Fish Curry', '300 ml', 'Non-Veg', 340, 16.99, 'kozhi-sukka'],
    ['Arachuvitta Sambar', 'Fresh Ground Lentils', '250 ml', 'Veg', 120, 5.99, 'rasam'],
    ['Mor Kuzhambu (Ash Gourd)', 'Spiced Buttermilk Curry', '250 ml', 'Veg', 130, 6.49, 'rasam'],
    ['Karuvadu Kuzhambu', 'Dry Fish Heritage', '250 ml', 'Non-Veg', 230, 11.49, 'kozhi-sukka'],
    ['Mochai Kara Kuzhambu', 'Field Bean Tangy', '250 ml', 'Veg', 145, 7.49, 'rasam'],
  ],
  'Seafood Specials': [
    ['Rameswaram Crab Masala', 'Whole Mud Crab Curry', '1 Whole Crab', 'Non-Veg', 440, 21.99, 'kozhi-sukka'],
    ['Nethili Meen Kuzhambu', 'Tangy Anchovy Pot', '280 ml', 'Non-Veg', 260, 12.99, 'kozhi-sukka'],
    ['Karimeen Pollichathu', 'Banana Leaf Seared', '1 Whole Fish', 'Non-Veg', 395, 19.49, 'kizhi-parotta'],
    ['Prawn Milagu Roast', 'Black Pepper Glaze', '220 grams', 'Non-Veg', 355, 17.49, 'kozhi-sukka'],
    ['Ayila Meen Tawa Fry', 'Mackerel Masala', '2 pcs', 'Non-Veg', 240, 11.99, 'kozhi-sukka'],
    ['Pomfret Varuval (Vavval)', 'Whole Crispy Pomfret', '1 Whole Fish', 'Non-Veg', 450, 22.49, 'kozhi-sukka'],
  ],
  'Mutton Heritage': [
    ['Mutton Sukka Varuval', 'Bone-in Karaikudi', '250 grams', 'Non-Veg', 370, 18.49, 'kozhi-sukka'],
    ['Mutton Pepper Fry (Boneless)', 'Tender Lamb Cubes', '250 grams', 'Non-Veg', 395, 19.49, 'kozhi-sukka'],
    ['Nalli Nihari Chettinad', 'Slow-Braised Shanks', '2 Shanks', 'Non-Veg', 410, 19.99, 'kozhi-sukka'],
    ['Mutton Keema Balls Masala', 'Kola Urundai Gravy', '280 grams', 'Non-Veg', 350, 17.49, 'kozhi-sukka'],
    ['Mutton Nenjelumbu Soup Fry', 'Rib Chop Pepper Roast', '250 grams', 'Non-Veg', 380, 18.99, 'kozhi-sukka'],
  ],
  'Chicken Classics': [
    ['Madurai Chicken Varuval', 'Dry Shallot Roast', '250 grams', 'Non-Veg', 280, 13.99, 'kozhi-sukka'],
    ['Nattu Kozhi Pepper Roast', 'Free-Range Country', '250 grams', 'Non-Veg', 325, 16.49, 'kozhi-sukka'],
    ['Chettinad Chicken Roast', 'Pan Seared Leg Quarters', '2 pcs', 'Non-Veg', 290, 14.49, 'kozhi-sukka'],
    ['Butter Chicken (South Spice)', 'Creamy Tomato Heritage', '280 grams', 'Non-Veg', 295, 14.99, 'kozhi-sukka'],
    ['Kongu Chicken Fry', 'Turmeric & Dry Chili', '250 grams', 'Non-Veg', 285, 14.49, 'kozhi-sukka'],
  ],
  'Egg Specials': [
    ['Madurai Mutton Salna Kalakki', 'Soft Runny Fold', '2 Eggs', 'Non-Veg', 95, 4.99, 'kizhi-parotta'],
    ['Double Egg Podimas', 'Pepper & Curry Leaf', '2 Eggs', 'Non-Veg', 90, 4.49, 'chilly-idly'],
    ['Muttai Masala Varuval', 'Pan-Fried Boiled Halves', '3 Eggs', 'Non-Veg', 130, 6.49, 'kozhi-sukka'],
    ['Chicken Keema Omelette', 'Fluffy Stuffed Fold', '2 Eggs', 'Non-Veg', 145, 7.49, 'kizhi-parotta'],
  ],
  'Rice & Variety Rice': [
    ['Thayir Sadam (Tempered Curd Rice)', 'Pomegranate & Ginger', '350 grams', 'Veg', 120, 5.99, 'virundhu-thali'],
    ['Kovil Puliyodharai', 'Temple Tamarind Rice', '350 grams', 'Veg', 135, 6.99, 'virundhu-thali'],
    ['Karaikudi Tomato Sadam', 'Spiced Ghee Rice', '350 grams', 'Veg', 130, 6.49, 'virundhu-thali'],
    ['Nei Sadam (Ghee Rice)', 'Cashew & Fried Onion', '350 grams', 'Veg', 160, 7.99, 'virundhu-thali'],
  ],
  'Bread & Rotis': [
    ['Veechu Parotta (Plain)', 'Paper-Thin Hand Tossed', '1 Large Pc', 'Veg', 65, 3.49, 'kizhi-parotta'],
    ['Whole Wheat Chapathi (2 pcs)', 'Served with Veg Kurma', '2 pcs', 'Veg', 95, 4.99, 'kizhi-parotta'],
    ['Garlic Butter Naan', 'Clay Oven Baked', '1 Large Pc', 'Veg', 85, 4.49, 'kizhi-parotta'],
  ],
  'Accompaniments': [
    ['Empty Mutton Salna Pot', 'Slow-Simmered Gravy', '250 ml', 'Non-Veg', 80, 3.99, 'rasam'],
    ['Appalam & Vadam Basket', '4 Assorted Crisps', '4 pcs', 'Veg', 55, 2.99, 'virundhu-thali'],
  ],
  'Chutneys & Podis': [
    ['Idli Milagai Podi + Gingelly Oil', 'House Stone-Ground', '100 grams', 'Veg', 60, 3.25, 'rasam'],
    ['Chettinad Kara Chutney Jar', 'Red Chili & Shallot', '120 ml', 'Veg', 55, 2.99, 'rasam'],
  ],
  'Desserts & Payasam': [
    ['Elaneer Payasam (Tender Coconut)', 'Chilled Signature', '180 ml', 'Veg', 145, 7.49, 'virundhu-thali'],
    ['Kavuni Arisi Halwa', 'Chettinad Black Rice', '150 grams', 'Veg', 160, 7.99, 'kozhi-sukka'],
    ['Tirunelveli Wheat Halwa', 'Pure Ghee Slow Roast', '150 grams', 'Veg', 140, 6.99, 'virundhu-thali'],
  ],
  'Filter Coffee & Beverages': [
    ['Kumbakonam Degree Filter Coffee', 'Brass Davara Tumbler', '150 ml', 'Veg', 65, 3.49, 'rasam'],
    ['Madurai Famous Jigarthanda', 'Almond Gum & Basundi', '300 ml', 'Veg', 135, 6.99, 'virundhu-thali'],
  ],
  'Combos & Family Packs': [
    ['Annachi Sunday Family Bucket', 'Serves 4 • Biryani + Sukka', '4 Servings', 'Non-Veg', 1290, 58.99, 'virundhu-thali'],
  ],
  'Festive Specials': [
    ['Chettinad Royal Festive Sadhya', '24-Item Seasonal Feast', '1 Grand Leaf', 'Veg', 550, 26.99, 'virundhu-thali'],
  ],
};

// Specific codes among rows 6..142 that are Sold Out so total hidden = 4 (138 active / 142 total = 97.2%)
const SOLD_OUT_NAMES = new Set([
  'Pottalam (Kizhi) Parotta',
  'Nethili Meen Varuval',
  'Madurai Kari Dosai (Mutton)',
  'Elaneer Payasam (Tender Coconut)',
]);

function buildAllDishes() {
  const dishes = [...HERO_DISHES];
  let idx = 6;

  for (const cat of INITIAL_CATEGORIES) {
    const templates = CATEGORY_DISH_TEMPLATES[cat.name] || [];
    templates.forEach((tpl, i) => {
      const [name, subtitle, portion, dietary, priceInr, priceUsd, imgKey] = tpl;
      const numStr = String(i + (HERO_DISHES.some((h) => h.section === cat.name) ? 2 : 1)).padStart(2, '0');
      const code = `${cat.codePrefix}-${numStr}`;
      const isSoldOut = SOLD_OUT_NAMES.has(name);

      dishes.push({
        id: `dish-${String(idx).padStart(3, '0')}`,
        code,
        name,
        subtitle,
        section: cat.name,
        portion,
        dietary,
        priceInr,
        priceUsd,
        status: isSoldOut ? 'Hidden (Sold Out)' : 'Active on Menu',
        outOfStock: isSoldOut,
        image: `/images/${imgKey}.jpg`,
        ingredients: `${cat.description}, curry leaves, roasted Chettinad spices, cold-pressed oil`,
        menus:
          cat.name === 'Thali (Meals)' || cat.name === 'Festive Specials'
            ? ['Dining Menu']
            : ['Dining Menu', 'Takeaway Menu', 'Delivery Menu'],
        channels:
          cat.name === 'Thali (Meals)'
            ? ['POS Counter', 'QR Table Order']
            : ['POS Counter', 'Swiggy / Zomato', 'QR Table Order'],
        spiceLevel: subtitle.includes('Spicy') || name.includes('Pepper') ? 'Hot' : 'Medium',
      });
      idx += 1;
    });
  }

  return dishes;
}

export const INITIAL_DISHES = buildAllDishes();

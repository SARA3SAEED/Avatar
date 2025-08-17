export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  image: string;
  features: string[];
  warranty: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'The Ultimate 2-Person Travel Tent',
    price: 800,
    originalPrice: 950,
    category: 'camp',
    description: 'Designed for comfort, durability, and portability. Features ample space for two adults.',
    image: 'https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: [
      'Dual-layer ventilated design for airflow',
      'High-density ripstop nylon fabric for durability',
      'Weighs 4.8 lbs with user-friendly features',
      'D-shaped doors and integrated mesh pockets'
    ],
    warranty: '3 years'
  },
  {
    id: '2',
    name: 'Women\'s Hiking Boots Pro',
    price: 299,
    category: 'hike',
    description: 'Professional-grade hiking boots designed for women, offering superior comfort and durability.',
    image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: [
      'Waterproof leather construction',
      'Advanced cushioning system',
      'Superior ankle support',
      'Vibram sole for maximum grip'
    ],
    warranty: '2 years'
  },
  {
    id: '3',
    name: 'Boy\'s Adventure Hiking Shoes',
    price: 129,
    category: 'hike',
    description: 'Lightweight and durable hiking shoes perfect for young adventurers.',
    image: 'https://images.pexels.com/photos/2529375/pexels-photo-2529375.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: [
      'Lightweight synthetic materials',
      'Non-slip rubber sole',
      'Quick-dry mesh lining',
      'Reinforced toe protection'
    ],
    warranty: '1 year'
  },
  {
    id: '4',
    name: 'Professional Climbing Harness',
    price: 189,
    category: 'climb',
    description: 'Safety-first climbing harness with advanced comfort features.',
    image: 'https://images.pexels.com/photos/433445/pexels-photo-433445.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: [
      'Dual-certified for climbing and mountaineering',
      'Adjustable leg loops',
      'Four gear loops',
      'Comfortable waist belt'
    ],
    warranty: '5 years'
  },
  {
    id: '5',
    name: 'Mountain Bike Helmet',
    price: 159,
    category: 'cycle',
    description: 'Lightweight mountain bike helmet with superior ventilation.',
    image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: [
      'MIPS technology',
      '18 air vents',
      'Adjustable fit system',
      'Removable visor'
    ],
    warranty: '2 years'
  },
  {
    id: '6',
    name: 'Winter Snow Jacket',
    price: 449,
    category: 'snow',
    description: 'Professional winter jacket for extreme weather conditions.',
    image: 'https://images.pexels.com/photos/7148621/pexels-photo-7148621.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: [
      'Waterproof and breathable',
      '700-fill down insulation',
      'Storm hood with adjustment',
      'Multiple pockets'
    ],
    warranty: '3 years'
  },
  {
    id: '7',
    name: 'Kayak Paddle Carbon Fiber',
    price: 219,
    category: 'paddle',
    description: 'Lightweight carbon fiber kayak paddle for serious paddlers.',
    image: 'https://images.pexels.com/photos/1499327/pexels-photo-1499327.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: [
      '100% carbon fiber construction',
      'Adjustable ferrule',
      'Ergonomic grip',
      'Ultra-lightweight at 1.8 lbs'
    ],
    warranty: '2 years'
  },
  {
    id: '8',
    name: 'Yoga Mat Premium',
    price: 89,
    category: 'yoga',
    description: 'Premium yoga mat with superior grip and cushioning.',
    image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: [
      'Extra thick 6mm cushioning',
      'Non-slip surface',
      'Eco-friendly materials',
      'Lightweight and portable'
    ],
    warranty: '1 year'
  }
];

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery) ||
    product.features.some(feature => feature.toLowerCase().includes(lowercaseQuery))
  );
};
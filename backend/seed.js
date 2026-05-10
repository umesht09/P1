const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const sampleProducts = [
  {
    name: 'Premium Wireless Headphones',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    description: 'High-fidelity sound with active noise cancellation and 30-hour battery life.',
    stock: 25,
    category: 'electronics',
  },
  {
    name: 'Mechanical Keyboard',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80',
    description: 'RGB backlit mechanical keyboard with tactile switches for the ultimate typing experience.',
    stock: 15,
    category: 'electronics',
  },
  {
    name: 'Running Sneakers',
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    description: 'Lightweight and breathable running shoes with superior cushioning for all terrains.',
    stock: 40,
    category: 'footwear',
  },
  {
    name: 'Minimalist Watch',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    description: 'Elegant stainless steel watch with sapphire crystal glass and leather strap.',
    stock: 10,
    category: 'accessories',
  },
  {
    name: 'Leather Backpack',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80',
    description: 'Durable full-grain leather backpack with padded laptop compartment. 20L capacity.',
    stock: 20,
    category: 'bags',
  },
  {
    name: 'Smart Water Bottle',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80',
    description: 'Temperature tracking water bottle that reminds you to stay hydrated throughout the day.',
    stock: 50,
    category: 'lifestyle',
  },
  {
    name: 'Portable Bluetooth Speaker',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80',
    description: '360° surround sound speaker with IPX7 waterproof rating and 12-hour playtime.',
    stock: 30,
    category: 'electronics',
  },
  {
    name: 'Yoga Mat Premium',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80',
    description: 'Non-slip 6mm thick eco-friendly yoga mat with alignment lines and carry strap.',
    stock: 35,
    category: 'sports',
  },
  {
    name: 'Ceramic Coffee Mug Set',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80',
    description: 'Set of 4 handcrafted 350ml ceramic mugs with matte finish and ergonomic handle.',
    stock: 60,
    category: 'kitchen',
  },
  {
    name: 'Polarized Sunglasses',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80',
    description: 'UV400 polarized lenses with lightweight titanium frame. Perfect for outdoor activities.',
    stock: 45,
    category: 'accessories',
  },
  {
    name: 'Succulent Plant Set',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=500&q=80',
    description: 'Set of 6 easy-care succulents in decorative terracotta pots. Perfect for desks.',
    stock: 80,
    category: 'lifestyle',
  },
  {
    name: 'Wireless Phone Charger',
    price: 22.99,
    image: 'https://images.unsplash.com/photo-1586953208270-0f4a51f1f62e?w=500&q=80',
    description: '15W fast wireless charging pad compatible with all Qi-enabled devices.',
    stock: 55,
    category: 'electronics',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    const inserted = await Product.insertMany(sampleProducts);
    console.log(`🌱 Seeded ${inserted.length} products successfully`);

    inserted.forEach((p) => console.log(`   ✔ ${p.name} — $${p.price}`));
  } catch (err) {
    console.error('❌ Seed error:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  }
};

seed();

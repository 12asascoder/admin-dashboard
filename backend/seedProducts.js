const mongoose = require('mongoose');
require('dotenv').config();

// Product Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  stock: { type: Number, required: true },
  image: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

// Sample products data
const products = [
  // Electronics
  { name: "iPhone 15 Pro", description: "Latest Apple smartphone with titanium design", price: 99999, category: "Electronics", stock: 50, image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400" },
  { name: "Samsung Galaxy S24", description: "Premium Android smartphone with AI features", price: 89999, category: "Electronics", stock: 45, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" },
  { name: "MacBook Pro M3", description: "Powerful laptop for professionals", price: 159999, category: "Electronics", stock: 30, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400" },
  { name: "Dell XPS 13", description: "Ultrabook with stunning display", price: 129999, category: "Electronics", stock: 25, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400" },
  { name: "iPad Air", description: "Versatile tablet for work and play", price: 59999, category: "Electronics", stock: 40, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400" },
  { name: "Sony WH-1000XM5", description: "Premium noise-cancelling headphones", price: 29999, category: "Electronics", stock: 60, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
  { name: "AirPods Pro", description: "Wireless earbuds with active noise cancellation", price: 24999, category: "Electronics", stock: 80, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400" },
  { name: "Apple Watch Series 9", description: "Smartwatch with health monitoring", price: 44999, category: "Electronics", stock: 35, image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400" },
  { name: "Nintendo Switch", description: "Gaming console for home and portable play", price: 34999, category: "Electronics", stock: 20, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400" },
  { name: "PlayStation 5", description: "Next-gen gaming console", price: 49999, category: "Electronics", stock: 15, image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400" },

  // Fashion
  { name: "Nike Air Max 270", description: "Comfortable running shoes", price: 12999, category: "Fashion", stock: 100, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
  { name: "Adidas Ultraboost 22", description: "Premium running shoes with boost technology", price: 15999, category: "Fashion", stock: 75, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400" },
  { name: "Levi's 501 Jeans", description: "Classic straight-fit jeans", price: 4999, category: "Fashion", stock: 120, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400" },
  { name: "Zara Cotton T-Shirt", description: "Comfortable everyday t-shirt", price: 1999, category: "Fashion", stock: 200, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
  { name: "H&M Hoodie", description: "Warm and cozy hoodie", price: 2999, category: "Fashion", stock: 150, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400" },
  { name: "Uniqlo Winter Jacket", description: "Insulated winter jacket", price: 7999, category: "Fashion", stock: 80, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400" },
  { name: "Puma Sports Shorts", description: "Lightweight athletic shorts", price: 2499, category: "Fashion", stock: 90, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400" },
  { name: "Ray-Ban Aviator Sunglasses", description: "Classic aviator style sunglasses", price: 12999, category: "Fashion", stock: 50, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400" },
  { name: "Casio G-Shock Watch", description: "Durable digital watch", price: 8999, category: "Fashion", stock: 60, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
  { name: "Gucci Leather Belt", description: "Premium leather belt", price: 24999, category: "Fashion", stock: 25, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400" },

  // Home & Kitchen
  { name: "Instant Pot Duo", description: "7-in-1 electric pressure cooker", price: 8999, category: "Home & Kitchen", stock: 40, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" },
  { name: "KitchenAid Stand Mixer", description: "Professional stand mixer", price: 24999, category: "Home & Kitchen", stock: 20, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" },
  { name: "Dyson V15 Vacuum", description: "Cordless vacuum cleaner", price: 39999, category: "Home & Kitchen", stock: 30, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Philips Air Fryer", description: "Healthy cooking with air frying", price: 6999, category: "Home & Kitchen", stock: 50, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" },
  { name: "Ninja Blender", description: "High-speed blender for smoothies", price: 5999, category: "Home & Kitchen", stock: 35, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" },
  { name: "Cuisinart Coffee Maker", description: "Programmable coffee maker", price: 4999, category: "Home & Kitchen", stock: 45, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400" },
  { name: "Lodge Cast Iron Skillet", description: "Pre-seasoned cast iron pan", price: 2999, category: "Home & Kitchen", stock: 60, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" },
  { name: "OXO Good Grips Can Opener", description: "Easy-to-use can opener", price: 999, category: "Home & Kitchen", stock: 100, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" },
  { name: "Bamboo Cutting Board", description: "Eco-friendly cutting board", price: 1999, category: "Home & Kitchen", stock: 80, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" },
  { name: "Stainless Steel Water Bottle", description: "Insulated water bottle", price: 1499, category: "Home & Kitchen", stock: 120, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400" },

  // Books
  { name: "The Great Gatsby", description: "Classic American novel by F. Scott Fitzgerald", price: 599, category: "Books", stock: 200, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { name: "To Kill a Mockingbird", description: "Harper Lee's masterpiece", price: 699, category: "Books", stock: 150, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { name: "1984 by George Orwell", description: "Dystopian fiction novel", price: 799, category: "Books", stock: 180, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { name: "Pride and Prejudice", description: "Jane Austen's romantic novel", price: 649, category: "Books", stock: 120, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { name: "The Catcher in the Rye", description: "J.D. Salinger's coming-of-age novel", price: 749, category: "Books", stock: 100, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { name: "Harry Potter and the Sorcerer's Stone", description: "First book in the Harry Potter series", price: 899, category: "Books", stock: 300, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { name: "The Lord of the Rings", description: "Epic fantasy trilogy", price: 1299, category: "Books", stock: 80, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { name: "The Chronicles of Narnia", description: "Fantasy series by C.S. Lewis", price: 999, category: "Books", stock: 90, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { name: "The Alchemist", description: "Philosophical novel by Paulo Coelho", price: 799, category: "Books", stock: 110, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
  { name: "Sapiens", description: "Brief history of humankind", price: 1199, category: "Books", stock: 70, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },

  // Sports & Outdoors
  { name: "Wilson Tennis Racket", description: "Professional tennis racket", price: 8999, category: "Sports & Outdoors", stock: 30, image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400" },
  { name: "Nike Basketball", description: "Official size basketball", price: 2999, category: "Sports & Outdoors", stock: 50, image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400" },
  { name: "Adidas Football", description: "Professional football", price: 2499, category: "Sports & Outdoors", stock: 40, image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400" },
  { name: "Yoga Mat", description: "Non-slip yoga mat", price: 1999, category: "Sports & Outdoors", stock: 60, image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400" },
  { name: "Dumbbell Set", description: "Adjustable dumbbell set", price: 4999, category: "Sports & Outdoors", stock: 25, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400" },
  { name: "Resistance Bands", description: "Set of resistance bands", price: 999, category: "Sports & Outdoors", stock: 80, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400" },
  { name: "Camping Tent", description: "4-person camping tent", price: 7999, category: "Sports & Outdoors", stock: 20, image: "https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=400" },
  { name: "Hiking Backpack", description: "40L hiking backpack", price: 3999, category: "Sports & Outdoors", stock: 35, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400" },
  { name: "Water Bottle", description: "Insulated water bottle", price: 1499, category: "Sports & Outdoors", stock: 100, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400" },
  { name: "Running Shoes", description: "Lightweight running shoes", price: 5999, category: "Sports & Outdoors", stock: 70, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },

  // Beauty & Personal Care
  { name: "L'Oreal Shampoo", description: "Moisturizing shampoo for all hair types", price: 499, category: "Beauty & Personal Care", stock: 150, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400" },
  { name: "Dove Body Wash", description: "Gentle body wash with moisturizer", price: 299, category: "Beauty & Personal Care", stock: 200, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400" },
  { name: "Cetaphil Face Cleanser", description: "Gentle facial cleanser", price: 799, category: "Beauty & Personal Care", stock: 120, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400" },
  { name: "Neutrogena Sunscreen", description: "SPF 50+ broad spectrum sunscreen", price: 599, category: "Beauty & Personal Care", stock: 100, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400" },
  { name: "Oral-B Toothbrush", description: "Electric toothbrush with app", price: 2999, category: "Beauty & Personal Care", stock: 80, image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400" },
  { name: "Colgate Toothpaste", description: "Whitening toothpaste", price: 199, category: "Beauty & Personal Care", stock: 300, image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400" },
  { name: "Gillette Razor", description: "5-blade disposable razor", price: 399, category: "Beauty & Personal Care", stock: 180, image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400" },
  { name: "Nivea Moisturizer", description: "24-hour moisturizing cream", price: 449, category: "Beauty & Personal Care", stock: 140, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400" },
  { name: "Pantene Conditioner", description: "Repair and protect conditioner", price: 399, category: "Beauty & Personal Care", stock: 160, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400" },
  { name: "Head & Shoulders Shampoo", description: "Anti-dandruff shampoo", price: 349, category: "Beauty & Personal Care", stock: 130, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400" },

  // Automotive
  { name: "Car Phone Mount", description: "Magnetic car phone holder", price: 999, category: "Automotive", stock: 80, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Car Charger", description: "Fast charging car adapter", price: 799, category: "Automotive", stock: 100, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Car Air Freshener", description: "Lavender scented air freshener", price: 199, category: "Automotive", stock: 200, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Car Floor Mats", description: "All-weather car floor mats", price: 1999, category: "Automotive", stock: 60, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Car Seat Covers", description: "Universal car seat covers", price: 2999, category: "Automotive", stock: 40, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Car Dashboard Camera", description: "1080p dash cam with night vision", price: 4999, category: "Automotive", stock: 30, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Car Jump Starter", description: "Portable car jump starter", price: 3999, category: "Automotive", stock: 25, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Car Tire Pressure Gauge", description: "Digital tire pressure gauge", price: 599, category: "Automotive", stock: 70, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Car Cleaning Kit", description: "Complete car cleaning kit", price: 1499, category: "Automotive", stock: 50, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Car Emergency Kit", description: "Emergency roadside assistance kit", price: 2499, category: "Automotive", stock: 35, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },

  // Toys & Games
  { name: "LEGO Classic Set", description: "Creative building blocks set", price: 2999, category: "Toys & Games", stock: 50, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
  { name: "Monopoly Board Game", description: "Classic property trading game", price: 1999, category: "Toys & Games", stock: 40, image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400" },
  { name: "Scrabble Board Game", description: "Word building board game", price: 1799, category: "Toys & Games", stock: 35, image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400" },
  { name: "Chess Set", description: "Wooden chess set with board", price: 2499, category: "Toys & Games", stock: 30, image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400" },
  { name: "Jenga Game", description: "Classic wooden block stacking game", price: 1299, category: "Toys & Games", stock: 45, image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400" },
  { name: "Uno Card Game", description: "Fast-paced card game", price: 499, category: "Toys & Games", stock: 80, image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400" },
  { name: "Puzzle 1000 Pieces", description: "Landscape puzzle 1000 pieces", price: 899, category: "Toys & Games", stock: 25, image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400" },
  { name: "Rubik's Cube", description: "3x3 classic puzzle cube", price: 599, category: "Toys & Games", stock: 100, image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400" },
  { name: "Remote Control Car", description: "RC car with remote control", price: 3999, category: "Toys & Games", stock: 20, image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400" },
  { name: "Action Figure Set", description: "Superhero action figure collection", price: 1999, category: "Toys & Games", stock: 60, image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400" },

  // Health & Wellness
  { name: "Digital Thermometer", description: "Fast and accurate digital thermometer", price: 799, category: "Health & Wellness", stock: 100, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400" },
  { name: "Blood Pressure Monitor", description: "Automatic blood pressure monitor", price: 2999, category: "Health & Wellness", stock: 40, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400" },
  { name: "Pulse Oximeter", description: "Finger pulse oximeter", price: 1499, category: "Health & Wellness", stock: 60, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400" },
  { name: "First Aid Kit", description: "Complete first aid kit", price: 1999, category: "Health & Wellness", stock: 30, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400" },
  { name: "Massage Gun", description: "Deep tissue massage gun", price: 4999, category: "Health & Wellness", stock: 25, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400" },
  { name: "Foam Roller", description: "High-density foam roller", price: 1299, category: "Health & Wellness", stock: 50, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400" },
  { name: "Yoga Block", description: "EVA foam yoga block", price: 599, category: "Health & Wellness", stock: 80, image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400" },
  { name: "Meditation Cushion", description: "Zafu meditation cushion", price: 1999, category: "Health & Wellness", stock: 35, image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400" },
  { name: "Essential Oil Diffuser", description: "Ultrasonic essential oil diffuser", price: 2499, category: "Health & Wellness", stock: 45, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400" },
  { name: "Weight Scale", description: "Digital bathroom scale", price: 1799, category: "Health & Wellness", stock: 70, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400" },

  // Pet Supplies
  { name: "Dog Food", description: "Premium dry dog food 15kg", price: 2999, category: "Pet Supplies", stock: 40, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
  { name: "Cat Food", description: "Grain-free cat food 10kg", price: 2499, category: "Pet Supplies", stock: 35, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
  { name: "Dog Leash", description: "Retractable dog leash", price: 999, category: "Pet Supplies", stock: 60, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
  { name: "Cat Litter Box", description: "Large cat litter box", price: 1999, category: "Pet Supplies", stock: 25, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
  { name: "Dog Bed", description: "Orthopedic dog bed", price: 3999, category: "Pet Supplies", stock: 20, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
  { name: "Cat Scratching Post", description: "Multi-level cat scratching post", price: 2999, category: "Pet Supplies", stock: 15, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
  { name: "Pet Toys Set", description: "Assorted pet toys", price: 1299, category: "Pet Supplies", stock: 50, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
  { name: "Pet Grooming Kit", description: "Complete pet grooming kit", price: 1799, category: "Pet Supplies", stock: 30, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
  { name: "Pet Carrier", description: "Soft-sided pet carrier", price: 2499, category: "Pet Supplies", stock: 25, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" },
  { name: "Pet Water Fountain", description: "Automatic pet water fountain", price: 1999, category: "Pet Supplies", stock: 20, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400" }
];

async function seedProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/admin-dashboard');
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log(`Successfully seeded ${products.length} products`);

    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
}

seedProducts();

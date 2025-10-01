const mongoose = require('mongoose');
require('dotenv').config();

// Order Schema
const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true }
  }],
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);
const User = mongoose.model('User', new mongoose.Schema({
  name: String,
  email: String,
  role: String
}));
const Product = mongoose.model('Product', new mongoose.Schema({
  name: String,
  price: Number,
  category: String
}));

// Sample orders data
const orders = [
  {
    userId: null, // Will be set to actual user ID
    products: [
      { productId: null, quantity: 2, price: 99999 }, // iPhone 15 Pro
      { productId: null, quantity: 1, price: 29999 }  // Sony Headphones
    ],
    totalAmount: 229997,
    status: 'delivered',
    shippingAddress: {
      street: '123 Main Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      country: 'India'
    }
  },
  {
    userId: null,
    products: [
      { productId: null, quantity: 1, price: 159999 }, // MacBook Pro
      { productId: null, quantity: 1, price: 24999 }   // AirPods Pro
    ],
    totalAmount: 184998,
    status: 'shipped',
    shippingAddress: {
      street: '456 Park Avenue',
      city: 'Delhi',
      state: 'Delhi',
      zipCode: '110001',
      country: 'India'
    }
  },
  {
    userId: null,
    products: [
      { productId: null, quantity: 3, price: 12999 }, // Nike Air Max
      { productId: null, quantity: 2, price: 4999 }   // Levi's Jeans
    ],
    totalAmount: 48995,
    status: 'processing',
    shippingAddress: {
      street: '789 Tech Park',
      city: 'Bangalore',
      state: 'Karnataka',
      zipCode: '560001',
      country: 'India'
    }
  },
  {
    userId: null,
    products: [
      { productId: null, quantity: 1, price: 8999 },  // Instant Pot
      { productId: null, quantity: 1, price: 6999 }   // Philips Air Fryer
    ],
    totalAmount: 15998,
    status: 'pending',
    shippingAddress: {
      street: '321 Garden Road',
      city: 'Chennai',
      state: 'Tamil Nadu',
      zipCode: '600001',
      country: 'India'
    }
  },
  {
    userId: null,
    products: [
      { productId: null, quantity: 5, price: 599 },   // The Great Gatsby
      { productId: null, quantity: 3, price: 699 }    // To Kill a Mockingbird
    ],
    totalAmount: 4692,
    status: 'delivered',
    shippingAddress: {
      street: '654 Library Lane',
      city: 'Kolkata',
      state: 'West Bengal',
      zipCode: '700001',
      country: 'India'
    }
  },
  {
    userId: null,
    products: [
      { productId: null, quantity: 1, price: 8999 },  // Wilson Tennis Racket
      { productId: null, quantity: 1, price: 1999 }   // Yoga Mat
    ],
    totalAmount: 10998,
    status: 'shipped',
    shippingAddress: {
      street: '987 Sports Complex',
      city: 'Pune',
      state: 'Maharashtra',
      zipCode: '411001',
      country: 'India'
    }
  },
  {
    userId: null,
    products: [
      { productId: null, quantity: 2, price: 499 },   // L'Oreal Shampoo
      { productId: null, quantity: 1, price: 2999 }   // Oral-B Toothbrush
    ],
    totalAmount: 3997,
    status: 'processing',
    shippingAddress: {
      street: '147 Beauty Street',
      city: 'Hyderabad',
      state: 'Telangana',
      zipCode: '500001',
      country: 'India'
    }
  },
  {
    userId: null,
    products: [
      { productId: null, quantity: 1, price: 999 },   // Car Phone Mount
      { productId: null, quantity: 1, price: 1999 }   // Car Floor Mats
    ],
    totalAmount: 2998,
    status: 'delivered',
    shippingAddress: {
      street: '258 Auto Plaza',
      city: 'Ahmedabad',
      state: 'Gujarat',
      zipCode: '380001',
      country: 'India'
    }
  },
  {
    userId: null,
    products: [
      { productId: null, quantity: 1, price: 2999 },  // LEGO Classic Set
      { productId: null, quantity: 1, price: 1999 }   // Monopoly Board Game
    ],
    totalAmount: 4998,
    status: 'pending',
    shippingAddress: {
      street: '369 Toy Store',
      city: 'Jaipur',
      state: 'Rajasthan',
      zipCode: '302001',
      country: 'India'
    }
  },
  {
    userId: null,
    products: [
      { productId: null, quantity: 1, price: 799 },   // Digital Thermometer
      { productId: null, quantity: 1, price: 2999 }   // Blood Pressure Monitor
    ],
    totalAmount: 3798,
    status: 'shipped',
    shippingAddress: {
      street: '741 Health Center',
      city: 'Lucknow',
      state: 'Uttar Pradesh',
      zipCode: '226001',
      country: 'India'
    }
  }
];

async function seedOrders() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/admin-dashboard');
    console.log('Connected to MongoDB');

    // Get a user to assign to orders
    const user = await User.findOne();
    if (!user) {
      console.log('No user found. Please create a user first.');
      process.exit(1);
    }

    // Get products to assign to orders
    const products = await Product.find().limit(20);
    if (products.length < 10) {
      console.log('Not enough products found. Please seed products first.');
      process.exit(1);
    }

    // Clear existing orders
    await Order.deleteMany({});
    console.log('Cleared existing orders');

    // Assign user and products to orders
    const ordersWithIds = orders.map((order, index) => {
      const orderCopy = { ...order };
      orderCopy.userId = user._id;
      
      // Assign products based on index
      orderCopy.products = order.products.map((product, productIndex) => {
        const productIndexInDB = (index * 2 + productIndex) % products.length;
        return {
          ...product,
          productId: products[productIndexInDB]._id
        };
      });

      return orderCopy;
    });

    // Insert new orders
    await Order.insertMany(ordersWithIds);
    console.log(`Successfully seeded ${ordersWithIds.length} orders`);

    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding orders:', error);
    process.exit(1);
  }
}

seedOrders();

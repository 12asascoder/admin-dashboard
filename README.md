# Admin Dashboard

A full-stack admin dashboard built with React frontend and Node.js/Express backend using MongoDB for data storage.

## Features

### 🎯 Core Functionality
- **User Authentication**: Login/Registration with JWT tokens
- **Dashboard Overview**: Statistics, recent orders, and top products
- **Product Management**: CRUD operations for products with categories
- **Order Management**: Create, view, and update orders with status tracking
- **User Management**: View and manage user accounts

### 🎨 UI/UX Features
- **Modern Design**: Beautiful gradient theme with glassmorphism effects
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Interactive Components**: Hover effects, animations, and smooth transitions
- **Indian Rupee Currency**: All prices displayed in ₹ (Indian Rupees)

### 📊 Data Management
- **100 Pre-populated Products**: Across 10 categories (Electronics, Fashion, Home & Kitchen, Books, Sports, Beauty, Automotive, Toys, Health, Pet Supplies)
- **10 Sample Orders**: With various statuses and shipping addresses
- **Real-time Updates**: Dynamic UI updates with REST API operations

## Tech Stack

### Frontend
- **React 18** with Vite for fast development
- **Tailwind CSS** for styling with custom components
- **React Router DOM** for navigation
- **Axios** for API calls
- **Heroicons** for icons

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** for cross-origin requests

## Project Structure

```
admin-dashboard/
├── backend/
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   ├── seedProducts.js    # Product seeding script
│   ├── seedOrders.js      # Order seeding script
│   └── env.example        # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   └── main.jsx       # App entry point
│   ├── package.json       # Frontend dependencies
│   └── tailwind.config.js # Tailwind configuration
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/12asascoder/admin-dashboard.git
   cd admin-dashboard
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your MongoDB connection string
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Seed the Database**
   ```bash
   # In backend directory
   node seedProducts.js  # Add 100 products
   node seedOrders.js    # Add 10 orders
   ```

### Environment Variables

Create a `.env` file in the backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/admin-dashboard
JWT_SECRET=your-secret-key
PORT=5001
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status

### Users
- `GET /api/users` - Get all users

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## Usage

1. **Start the application**
   - Backend runs on `http://localhost:5001`
   - Frontend runs on `http://localhost:5173`

2. **Create an account**
   - Register a new admin account
   - Login with your credentials

3. **Explore the dashboard**
   - View statistics and recent activity
   - Manage products and orders
   - Create new orders with multiple products

## Features in Detail

### Dashboard
- Real-time statistics (users, products, orders, revenue)
- Recent orders table with status updates
- Top products display
- Beautiful gradient cards with hover effects

### Product Management
- Add, edit, and delete products
- Category-based organization
- Stock management
- Price tracking in Indian Rupees

### Order Management
- Create orders with multiple products
- Customer selection from registered users
- Shipping address management
- Status tracking (pending, processing, shipped, delivered)
- Order details modal with complete information

### User Management
- View all registered users
- User role management
- Account information display

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with modern web technologies
- Inspired by modern admin dashboard designs
- Uses best practices for React and Node.js development

## Support

If you have any questions or need help, please open an issue on GitHub.

---

**Happy Coding! 🚀**
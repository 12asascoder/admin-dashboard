# Admin Dashboard

A modern, full-stack admin dashboard built with React frontend and Node.js/Express backend with MongoDB integration.

## Features

- **User Authentication**: Secure login/registration system with JWT tokens
- **Dashboard Overview**: Real-time statistics and analytics
- **Product Management**: CRUD operations for products with image support
- **User Management**: View and manage user accounts
- **Order Management**: Track and update order status
- **Responsive Design**: Modern UI/UX with Tailwind CSS
- **REST API**: Complete backend API with proper error handling

## Tech Stack

### Frontend
- React 18 with Vite
- React Router for navigation
- Tailwind CSS for styling
- Heroicons for icons
- Axios for API calls
- Context API for state management

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd admin-dashboard
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/admin-dashboard
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env file
```

## Running the Application

### Development Mode

1. Start the backend server:
```bash
cd backend
npm run dev
```

2. Start the frontend development server:
```bash
cd frontend
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Production Mode

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Start the backend:
```bash
cd backend
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID (Admin only)

### Orders
- `GET /api/orders` - Get all orders (Admin only)
- `GET /api/orders/:id` - Get order by ID (Admin only)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics (Admin only)

## Project Structure

```
admin-dashboard/
├── backend/
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── env.example        # Environment variables example
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── package.json       # Frontend dependencies
│   └── tailwind.config.js # Tailwind configuration
└── README.md
```

## Usage

1. **First Time Setup**: Register an admin account
2. **Login**: Use your credentials to access the dashboard
3. **Dashboard**: View overview statistics and recent activity
4. **Products**: Add, edit, and manage products
5. **Users**: View registered users
6. **Orders**: Track and update order status

## Features Demonstrated

- ✅ REST API operations (GET, POST, PUT, DELETE)
- ✅ MongoDB database integration
- ✅ Dynamic UI updates with real-time data
- ✅ Form handling and validation
- ✅ Authentication and authorization
- ✅ Responsive design
- ✅ Modern UI/UX with Tailwind CSS
- ✅ Error handling and loading states

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

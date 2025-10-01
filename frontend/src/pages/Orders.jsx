import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  MagnifyingGlassIcon,
  EyeIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';
import LoadingSpinner from '../components/LoadingSpinner';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [newOrder, setNewOrder] = useState({
    userId: '',
    products: [{ productId: '', quantity: 1, price: 0 }],
    shippingAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'India'
    }
  });

  useEffect(() => {
    fetchOrders();
    fetchProducts();
    fetchUsers();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
        await axios.put(`http://localhost:5001/api/orders/${orderId}/status`, {
        status: newStatus,
      });
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      setError('Failed to update order status');
    }
  };

  const handleViewOrder = async (orderId) => {
    try {
      const response = await axios.get(`http://localhost:5001/api/orders/${orderId}`);
      setSelectedOrder(response.data);
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching order details:', error);
      setError('Failed to load order details');
    }
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    try {
      // Calculate total amount
      const totalAmount = newOrder.products.reduce((total, product) => {
        const selectedProduct = products.find(p => p._id === product.productId);
        return total + (selectedProduct ? selectedProduct.price * product.quantity : 0);
      }, 0);

      const orderData = {
        ...newOrder,
        totalAmount,
        products: newOrder.products.map(product => {
          const selectedProduct = products.find(p => p._id === product.productId);
          return {
            productId: product.productId,
            quantity: product.quantity,
            price: selectedProduct ? selectedProduct.price : 0
          };
        })
      };

      await axios.post('http://localhost:5001/api/orders', orderData);
      setShowCreateModal(false);
      setNewOrder({
        userId: '',
        products: [{ productId: '', quantity: 1, price: 0 }],
        shippingAddress: {
          street: '',
          city: '',
          state: '',
          zipCode: '',
          country: 'India'
        }
      });
      fetchOrders();
    } catch (error) {
      console.error('Error creating order:', error);
      setError('Failed to create order');
    }
  };

  const addProduct = () => {
    setNewOrder({
      ...newOrder,
      products: [...newOrder.products, { productId: '', quantity: 1, price: 0 }]
    });
  };

  const removeProduct = (index) => {
    if (newOrder.products.length > 1) {
      setNewOrder({
        ...newOrder,
        products: newOrder.products.filter((_, i) => i !== index)
      });
    }
  };

  const updateProduct = (index, field, value) => {
    const updatedProducts = [...newOrder.products];
    updatedProducts[index] = { ...updatedProducts[index], [field]: value };
    setNewOrder({ ...newOrder, products: updatedProducts });
  };

  const filteredOrders = orders.filter(order =>
    order.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.userId?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order._id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage customer orders and track their status.
        </p>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="text-sm text-red-700">{error}</div>
        </div>
      )}

      {/* Search and Create Button */}
      <div className="flex justify-between items-center">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn btn-primary btn-md flex items-center gap-2"
        >
          <PlusIcon className="h-4 w-4" />
          Create Order
        </button>
      </div>

      {/* Orders Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    #{order._id.slice(-8)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {order.userId?.name || 'Unknown'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.userId?.email || 'No email'}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ₹{order.totalAmount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                      className={`text-xs font-semibold rounded-full px-2 py-1 border-0 ${getStatusColor(order.status)}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleViewOrder(order._id)}
                      className="text-primary-600 hover:text-primary-900"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No orders found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm ? 'Try adjusting your search terms.' : 'No orders have been placed yet.'}
          </p>
        </div>
      )}

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Order Details
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900">Order Information</h4>
                  <p className="text-sm text-gray-500">ID: {selectedOrder._id}</p>
                  <p className="text-sm text-gray-500">Date: {new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                  <p className="text-sm text-gray-500">Total: ₹{selectedOrder.totalAmount}</p>
                  <p className="text-sm text-gray-500">Status: {selectedOrder.status}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Customer</h4>
                  <p className="text-sm text-gray-500">Name: {selectedOrder.userId?.name || 'Unknown'}</p>
                  <p className="text-sm text-gray-500">Email: {selectedOrder.userId?.email || 'No email'}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900">Products</h4>
                  <div className="space-y-2">
                    {selectedOrder.products?.map((item, index) => (
                      <div key={index} className="text-sm text-gray-500">
                        <p>{item.productId?.name || 'Unknown Product'}</p>
                        <p>Quantity: {item.quantity} × ₹{item.price}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedOrder.shippingAddress && (
                  <div>
                    <h4 className="font-medium text-gray-900">Shipping Address</h4>
                    <p className="text-sm text-gray-500">
                      {selectedOrder.shippingAddress.street}<br />
                      {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}<br />
                      {selectedOrder.shippingAddress.country}
                    </p>
                  </div>
                )}
              </div>
              <div className="flex justify-end pt-4">
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSelectedOrder(null);
                  }}
                  className="btn btn-primary btn-md"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Order Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Create New Order
              </h3>
              <form onSubmit={handleCreateOrder} className="space-y-4">
                {/* Customer Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Customer
                  </label>
                  <select
                    value={newOrder.userId}
                    onChange={(e) => setNewOrder({ ...newOrder, userId: e.target.value })}
                    className="input"
                    required
                  >
                    <option value="">Select a customer</option>
                    {users.map((user) => (
                      <option key={user._id} value={user._id}>
                        {user.name} ({user.email})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Products */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Products
                  </label>
                  {newOrder.products.map((product, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <select
                        value={product.productId}
                        onChange={(e) => updateProduct(index, 'productId', e.target.value)}
                        className="input flex-1"
                        required
                      >
                        <option value="">Select a product</option>
                        {products.map((prod) => (
                          <option key={prod._id} value={prod._id}>
                            {prod.name} - ₹{prod.price}
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        min="1"
                        value={product.quantity}
                        onChange={(e) => updateProduct(index, 'quantity', parseInt(e.target.value))}
                        className="input w-20"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => removeProduct(index)}
                        className="btn btn-secondary btn-sm"
                        disabled={newOrder.products.length === 1}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addProduct}
                    className="btn btn-outline btn-sm"
                  >
                    Add Product
                  </button>
                </div>

                {/* Shipping Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Shipping Address
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Street"
                      value={newOrder.shippingAddress.street}
                      onChange={(e) => setNewOrder({
                        ...newOrder,
                        shippingAddress: { ...newOrder.shippingAddress, street: e.target.value }
                      })}
                      className="input"
                      required
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={newOrder.shippingAddress.city}
                      onChange={(e) => setNewOrder({
                        ...newOrder,
                        shippingAddress: { ...newOrder.shippingAddress, city: e.target.value }
                      })}
                      className="input"
                      required
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={newOrder.shippingAddress.state}
                      onChange={(e) => setNewOrder({
                        ...newOrder,
                        shippingAddress: { ...newOrder.shippingAddress, state: e.target.value }
                      })}
                      className="input"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Zip Code"
                      value={newOrder.shippingAddress.zipCode}
                      onChange={(e) => setNewOrder({
                        ...newOrder,
                        shippingAddress: { ...newOrder.shippingAddress, zipCode: e.target.value }
                      })}
                      className="input"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="btn btn-secondary btn-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary btn-md"
                  >
                    Create Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;

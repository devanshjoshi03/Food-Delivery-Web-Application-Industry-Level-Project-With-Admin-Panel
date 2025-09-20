import React, { useContext, useState } from 'react';
import './Payment.css';
import { StoreContext } from '../../Components/Context/StoreContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Payment = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url, userId, getAuthHeaders } = useContext(StoreContext);
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePayment = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      // Get delivery information from localStorage
      const deliveryInfo = JSON.parse(localStorage.getItem('deliveryInfo'));
      console.log('Delivery Info:', deliveryInfo);

      // Check if delivery info exists
      if (!deliveryInfo) {
        setError("Please fill in delivery information first");
        navigate('/order');
        return;
      }

      // Validate required address fields
      const requiredFields = ['firstName', 'lastName', 'email', 'street', 'city', 'state', 'zipcode', 'country', 'phone'];
      const missingFields = requiredFields.filter(field => !deliveryInfo[field]);
      if (missingFields.length > 0) {
        setError(`Please fill in all required fields: ${missingFields.join(', ')}`);
        navigate('/order');
        return;
      }

      let orderItems = [];
      food_list.map((item) => {
        if (cartItems[item._id] > 0) {
          let itemInfo = {
            _id: item._id,
            name: item.name,
            price: item.price,
            quantity: cartItems[item._id],
            image: item.image,
            description: item.description,
            category: item.category
          };
          orderItems.push(itemInfo);
        }
      });
      console.log('Order Items:', orderItems);

      if (orderItems.length === 0) {
        setError("Your cart is empty");
        navigate('/cart');
        return;
      }

      let orderData = {
        items: orderItems,
        amount: getTotalCartAmount() + 2,
        paymentMethod: paymentMethod,
        address: deliveryInfo
      };
      console.log('Order Data being sent:', orderData);
      console.log('Token:', token);

      const response = await axios.post(
        url + "/api/order/place", 
        orderData, 
        { headers: getAuthHeaders() }
      );
      console.log('Server Response:', response.data);

      if (response.data.success) {
        localStorage.removeItem('deliveryInfo');
        localStorage.removeItem('cartItems');
        navigate('/thank-you');
      } else {
        setError(response.data.message || "Failed to place order");
      }
    } catch (error) {
      console.error("Payment error:", error);
      if (error.response?.status === 401) {
        // Handle unauthorized error
        localStorage.removeItem("token");
        setError("Your session has expired. Please login again.");
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        setError(error.response?.data?.message || "Failed to place order. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2>Payment Details</h2>
        {error && (
          <div className="error-message" style={{ 
            color: '#ffffff', 
            marginBottom: '20px', 
            textAlign: 'center',
            padding: '15px',
            backgroundColor: '#dc3545',
            borderRadius: '8px',
            border: 'none',
            fontSize: '16px',
            fontWeight: '600',
            boxShadow: '0 4px 6px rgba(220, 53, 69, 0.2)',
            position: 'relative',
            zIndex: '1000'
          }}>
            ⚠️ {error}
          </div>
        )}
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-item">
            <span>Subtotal:</span>
            <span>${getTotalCartAmount()}</span>
          </div>
          <div className="summary-item">
            <span>Delivery Fee:</span>
            <span>$2</span>
          </div>
          <div className="summary-item total">
            <span>Total:</span>
            <span>${getTotalCartAmount() + 2}</span>
          </div>
        </div>

        <div className="payment-methods">
          <h3>Select Payment Method</h3>
          <div className="payment-option">
            <input
              type="radio"
              id="cod"
              name="paymentMethod"
              value="cod"
              checked={paymentMethod === 'cod'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <label htmlFor="cod">Cash on Delivery</label>
          </div>
        </div>

        <div className="payment-actions">
          <button 
            onClick={() => navigate('/order')} 
            className="back-button"
            disabled={isLoading}
          >
            Back to Order
          </button>
          <button 
            onClick={handlePayment} 
            className="pay-button"
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
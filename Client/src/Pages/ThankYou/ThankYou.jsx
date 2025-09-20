import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ThankYou.css';

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to myorders after 3 seconds
    const timer = setTimeout(() => {
      navigate('/myorders');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="thank-you-container">
      <div className="thank-you-card">
        <div className="checkmark-circle">
          <div className="checkmark"></div>
        </div>
        <h1>Thank You for Your Order!</h1>
        <p>Your order has been successfully placed.</p>
        <p className="redirect-message">Redirecting to your orders...</p>
      </div>
    </div>
  );
};

export default ThankYou; 
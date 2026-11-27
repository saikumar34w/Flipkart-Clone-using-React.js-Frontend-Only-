
import React from 'react';
import { Link } from 'react-router-dom';

function OrderSuccess() {
  const order = JSON.parse(
    localStorage.getItem('lastOrder')
  );

  return (
    <div className="order-success">

      <h1>🎉 Order Placed Successfully!</h1>

      <p>Thank you for shopping with Flipkart.</p>

      {order && (
        <div className="success-details">
          <h3>Order Details</h3>

          <p>Order ID: {order.id}</p>

          <p>
            Total Amount: ₹
            {order.totalPrice.toLocaleString('en-IN')}
          </p>

          <p>Payment: {order.paymentMethod}</p>

          <p>Delivery Address: {order.address}</p>
        </div>
      )}

      <Link to="/" className="continue-btn">
        Continue Shopping
      </Link>

    </div>
  );
}

export default OrderSuccess;

import React from 'react';
import { Link, useParams } from 'react-router-dom';

function TrackOrder() {
  const { id } = useParams();

  const orders = JSON.parse(
    localStorage.getItem('orders') || '[]'
  );

  const order = orders.find(
    item => String(item.id) === id
  );

  const steps = [
    'Ordered',
    'Packed',
    'Shipped',
    'Delivered'
  ];

  if (!order) {
    return (
      <div className="track-order-page">
        <h2>Order Not Found</h2>
        <Link to="/my-orders">Go to My Orders</Link>
      </div>
    );
  }

  const currentStep = steps.indexOf(order.status);

  return (
    <div className="track-order-page">
      <h2>Track Your Order</h2>

      <div className="tracking-card">
        <h3>Order ID: {order.id}</h3>

        <p>
          Order Date: {order.orderDate}
        </p>

        <p>
          Total Amount: ₹
          {order.totalPrice.toLocaleString('en-IN')}
        </p>

        <h3 className="tracking-status">
          Current Status: {order.status}
        </h3>

        <div className="tracking-steps">
          {steps.map((step, index) => (
            <div
              className={`tracking-step ${
                index <= currentStep ? 'completed' : ''
              }`}
              key={step}
            >
              <div className="tracking-circle">
                {index <= currentStep ? '✓' : index + 1}
              </div>

              <p>{step}</p>
            </div>
          ))}
        </div>

        <h3>Products</h3>

        {order.items.map(item => (
          <div className="tracking-product" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div>
              <h4>{item.name}</h4>
              <p>Quantity: {item.quantity}</p>
            </div>
          </div>
        ))}

        <Link to="/my-orders" className="continue-btn">
          Back to My Orders
        </Link>
      </div>
    </div>
  );
}

export default TrackOrder;
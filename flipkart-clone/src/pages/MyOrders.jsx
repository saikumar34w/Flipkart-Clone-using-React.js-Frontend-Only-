import React from 'react';
import { Link } from 'react-router-dom';

function MyOrders() {
  const orders = JSON.parse(
    localStorage.getItem('orders') || '[]'
  );

  return (
    <div className="my-orders-page">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <div className="orders-empty">
          <h3>No Orders Found</h3>
          <p>You have not placed any orders yet.</p>

          <Link to="/" className="continue-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        [...orders].reverse().map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-card-header">
              <div>
                <h3>Order ID: {order.id}</h3>
                <p>{order.orderDate}</p>
              </div>

              <h3 className="order-total">
                ₹{order.totalPrice.toLocaleString('en-IN')}
              </h3>
            </div>

            <div className="order-card-details">
              <p><strong>Payment:</strong> {order.paymentMethod}</p>
              <p><strong>Phone:</strong> {order.phone}</p>
              <p><strong>Address:</strong> {order.address}</p>
            </div>

            <h4>Ordered Products</h4>
            

            {order.items.map((item) => (
              <div className="order-history-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>
                  <p>Quantity: {item.quantity}</p>
                  <p>
                    Price: ₹{(
                      item.price * item.quantity
                    ).toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            ))}
            <Link
  to={`/track-order/${order.id}`}
  className="track-order-btn"
>
  Track Order
</Link>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
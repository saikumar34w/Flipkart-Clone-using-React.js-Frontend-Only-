
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { clearCart } from '../redux/cartSlice';

function Checkout() {
  const cartItems = useSelector(
    state => state.cart.items
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = (e) => {
  e.preventDefault();

  if (cartItems.length === 0) {
    alert('Your cart is empty');
    return;
  }

  const order = {
  id: Date.now(),
  items: cartItems,
  address,
  phone,
  paymentMethod,
  totalPrice,
  orderDate: new Date().toLocaleString(),
  status: 'Ordered'
};
  // Get existing orders
  const existingOrders = JSON.parse(
    localStorage.getItem('orders') || '[]'
  );

  // Add the new order
  const updatedOrders = [...existingOrders, order];

  // Save all orders
  localStorage.setItem('orders', JSON.stringify(updatedOrders));
  localStorage.setItem('lastOrder', JSON.stringify(order));

  dispatch(clearCart());

  navigate('/order-success');
};

  return (
    <div className="checkout-page">

      <h2>Checkout</h2>

      <div className="checkout-layout">

        <form
          className="address-section"
          onSubmit={handlePlaceOrder}
        >
          <h3>Delivery Address</h3>

          <textarea
            placeholder="Enter your full delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Enter Mobile Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit mobile number"
            required
          />

          <h3>Payment Method</h3>

          <label>
            <input
              type="radio"
              name="payment"
              value="COD"
              checked={paymentMethod === 'COD'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="UPI"
              checked={paymentMethod === 'UPI'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            UPI Payment (Demo)
          </label>

          <button type="submit" className="confirm-order-btn">
            Place Order
          </button>
        </form>

        <div className="order-summary">
          <h3>Order Summary</h3>

          {cartItems.map(item => (
            <div className="summary-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </span>
            </div>
          ))}

          <hr />

          <h3>
            Total: ₹{totalPrice.toLocaleString('en-IN')}
          </h3>
        </div>

      </div>
    </div>
  );
}

export default Checkout;


import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const cartItems = useSelector(
    state => state.cart.items
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty</h2>
        <p>Add some products to your cart.</p>
        <Link to="/" className="continue-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>My Shopping Cart</h2>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map(item => (
            <div className="cart-item" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
                className="cart-product-image"
              />

              <div className="cart-product-details">
                <h3>{item.name}</h3>
                <p>₹{item.price.toLocaleString('en-IN')}</p>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Price Details</h3>

          <p>Total Items: {totalItems}</p>

          <p>
            Total Price: ₹
            {totalPrice.toLocaleString('en-IN')}
          </p>
<button
  className="place-order-btn"
  onClick={() => navigate('/checkout')}
>
  Place Order
</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;

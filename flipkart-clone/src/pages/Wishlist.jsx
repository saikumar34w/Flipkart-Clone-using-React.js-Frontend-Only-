
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import { addToCart } from '../redux/cartSlice';
import { removeFromWishlist } from '../redux/wishlistSlice';

function Wishlist() {
  const wishlistItems = useSelector(
    state => state.wishlist.items
  );

  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    alert('Product added to cart!');
  };

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="empty-wishlist">
        <h2>Your Wishlist is Empty ❤️</h2>
        <p>Add your favourite products to your wishlist.</p>

        <Link to="/" className="continue-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">

      <h2>My Wishlist ❤️</h2>

      <div className="wishlist-container">

        {wishlistItems.map(product => (
          <div className="wishlist-card" key={product.id}>

            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p className="product-price">
              ₹{product.price.toLocaleString('en-IN')}
            </p>

            <button
              className="add-cart-btn"
              onClick={() => handleAddToCart(product)}
            >
              Add to Cart
            </button>

            <button
              className="wishlist-remove-btn"
              onClick={() => handleRemove(product.id)}
            >
              Remove
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Wishlist;

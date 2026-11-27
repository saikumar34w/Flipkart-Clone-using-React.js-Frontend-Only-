
import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';

import { addToCart } from '../redux/cartSlice';
import { addToWishlist } from '../redux/wishlistSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    alert('Product added to cart successfully!');
  };

  const handleAddToWishlist = () => {
    dispatch(addToWishlist(product));
    alert('Product added to wishlist!');
  };

  const handleProductClick = () => {
    navigate(`/product/${product.id}`);
  };

  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) * 100
  );

  return (
    <div className="product-card">

      <button
        className="wishlist-btn"
        onClick={handleAddToWishlist}
        title="Add to Wishlist"
        aria-label="Add to Wishlist"
      >
        <FaHeart />
      </button>

      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        onClick={handleProductClick}
      />

      <h3 onClick={handleProductClick}>
        {product.name}
      </h3>

      <p className="product-rating">
        ⭐ {product.rating}
      </p>

      <p className="product-price">
        ₹{product.price.toLocaleString('en-IN')}
      </p>

      <p className="product-discount">
        {discount}% off
      </p>

      <button
        className="add-cart-btn"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;

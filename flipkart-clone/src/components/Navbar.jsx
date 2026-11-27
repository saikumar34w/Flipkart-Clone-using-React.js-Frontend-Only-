
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import {
  FaShoppingCart,
  FaSearch,
  FaStore,
  FaEllipsisV,
  FaHeart
} from 'react-icons/fa';


function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');

  const cartItems = useSelector(
    state => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

const loggedInUser = JSON.parse(
  localStorage.getItem('loggedInUser')
);


  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchTerm.trim()) {
      navigate(`/?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/');
    }
  };

  return (
    <nav className="flipkart-navbar">

      <Link to="/" className="nav-logo">
        <h2>Flipkart</h2>
        <span>Explore Plus ✨</span>
      </Link>

      <form className="nav-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for products, brands and more"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button type="submit"  aria-label="Search products">
          <FaSearch />
        </button>
      </form>

   
{loggedInUser ? (
  <Link to="/profile" className="login-btn">
    {loggedInUser.name}
  </Link>
) : (
  <Link to="/login" className="login-btn">
    Login
  </Link>
)}


      <div className="nav-seller">
        <FaStore />
        Become a Seller
      </div>

      <div className="nav-more">
        <FaEllipsisV />
        More
      </div>
      <Link to="/wishlist" className="nav-wishlist">
  <FaHeart />
  Wishlist
</Link>

      <Link to="/cart" className="nav-cart">
        <FaShoppingCart />
        Cart ({cartCount})
      </Link>
      <Link to="/my-orders" className="nav-orders">
  My Orders
</Link>


    </nav>
  );
}

export default Navbar;

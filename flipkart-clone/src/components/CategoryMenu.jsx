
import React from 'react';
import { useNavigate } from 'react-router-dom';

import {
  FaShoppingBasket,
  FaMobileAlt,
  FaTshirt,
  FaLaptop,
  FaHome,
  FaTv,
  FaPlane,
  FaSmile
} from 'react-icons/fa';

const categories = [
  { name: 'Grocery', icon: <FaShoppingBasket /> },
  { name: 'Mobiles', icon: <FaMobileAlt /> },
  { name: 'Fashion', icon: <FaTshirt /> },
  { name: 'Electronics', icon: <FaLaptop /> },
  { name: 'Home', icon: <FaHome /> },
  { name: 'Appliances', icon: <FaTv /> },
  { name: 'Travel', icon: <FaPlane /> },
  { name: 'Beauty', icon: <FaSmile /> }
];

function CategoryMenu() {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/?category=${encodeURIComponent(category)}`);
  };

  return (
    <div className="category-menu">
      {categories.map((category, index) => (
        <div
          className="category-item"
          key={index}
          onClick={() => handleCategoryClick(category.name)}
        >
          <div className="category-icon">
            {category.icon}
          </div>

          <p>{category.name}</p>
        </div>
      ))}
    </div>
  );
}

export default CategoryMenu;

import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

function RecentlyViewed() {
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    const savedProducts = JSON.parse(
      localStorage.getItem('recentlyViewed') || '[]'
    );

    setRecentProducts(savedProducts);
  }, []);

  if (recentProducts.length === 0) {
    return null;
  }

  return (
    <div className="recently-viewed-section">
      <h2>Recently Viewed Products</h2>

      <div className="product-grid">
        {recentProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default RecentlyViewed;
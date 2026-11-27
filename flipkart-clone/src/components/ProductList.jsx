import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import products from '../data/products';
import ProductCard from './ProductCard';

function ProductList() {
  const [searchParams] = useSearchParams();

  const searchTerm = searchParams.get('search') || '';
  const selectedCategory = searchParams.get('category') || '';

  const [sortOrder, setSortOrder] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory
      ? product.category === selectedCategory
      : true;

    const matchesMinPrice = minPrice === ''
      ? true
      : product.price >= Number(minPrice);

    const matchesMaxPrice = maxPrice === ''
      ? true
      : product.price <= Number(maxPrice);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });

  if (sortOrder === 'low-high') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high-low') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortOrder === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  const resetFilters = () => {
    setSortOrder('');
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <div className="product-section">
      <h2>
        {selectedCategory || 'Best Deals on Products'}
      </h2>

      <div className="product-filters">
        <div className="filter-group">
        <label htmlFor="sortOrder">Sort By:</label>

<select
  id="sortOrder"
  value={sortOrder}
  onChange={(e) => setSortOrder(e.target.value)}
>
  <option value="">Default</option>
  <option value="low-high">Price: Low to High</option>
  <option value="high-low">Price: High to Low</option>
  <option value="rating">Customer Rating</option>
</select>
        </div>

        <div className="filter-group">
          <label>Min Price:</label>

          <input
            type="number"
            placeholder="Minimum"
            value={minPrice}
            min="0"
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Max Price:</label>

          <input
            type="number"
            placeholder="Maximum"
            value={maxPrice}
            min="0"
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>

        <button
          className="reset-filter-btn"
          onClick={resetFilters}
        >
          Reset Filters
        </button>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <p className="no-products">
          No products found.
        </p>
      )}
    </div>
  );
}

export default ProductList;
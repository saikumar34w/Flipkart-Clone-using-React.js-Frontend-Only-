import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import products from '../data/products';
import { addToCart } from '../redux/cartSlice';

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = products.find(
    item => item.id === Number(id)
  );
  useEffect(() => {
  if (!product) return;

  const viewedProducts = JSON.parse(
    localStorage.getItem('recentlyViewed') || '[]'
  );

  const updatedProducts = [
    product,
    ...viewedProducts.filter(
      item => item.id !== product.id
    )
  ].slice(0, 6);

  localStorage.setItem(
    'recentlyViewed',
    JSON.stringify(updatedProducts)
  );
}, [product]);

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');

  const [reviews, setReviews] = useState(() => {
    const savedReviews = JSON.parse(
      localStorage.getItem('productReviews') || '{}'
    );

    return savedReviews[id] || [];
  });

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!review.trim()) {
      alert('Please enter your review');
      return;
    }

    const newReview = {
      id: Date.now(),
      rating,
      comment: review.trim(),
      date: new Date().toLocaleDateString()
    };

    const allReviews = JSON.parse(
      localStorage.getItem('productReviews') || '{}'
    );

    const updatedReviews = [
      ...(allReviews[id] || []),
      newReview
    ];

    allReviews[id] = updatedReviews;

    localStorage.setItem(
      'productReviews',
      JSON.stringify(allReviews)
    );

    setReviews(updatedReviews);
    setReview('');
    setRating(5);

    alert('Review submitted successfully!');
  };

  const averageRating = reviews.length
    ? (
        reviews.reduce((total, item) => total + item.rating, 0) /
        reviews.length
      ).toFixed(1)
    : product.rating;

  return (
    <div className="product-details-page">

      <div className="product-details">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <h2>{product.name}</h2>

          <p className="details-rating">
            ⭐ {averageRating} / 5
            ({reviews.length} customer reviews)
          </p>

          <h2>
            ₹{product.price.toLocaleString('en-IN')}
          </h2>

          <p>
            <del>
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </del>
          </p>

          <p>Category: {product.category}</p>

          <p>
            This product offers great quality and value.
            Shop now and enjoy your purchase.
          </p>

          <button
            className="add-cart-btn"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Customer Reviews */}

      <div className="reviews-section">
        <h2>Ratings & Reviews</h2>

        <form
          className="review-form"
          onSubmit={handleSubmitReview}
        >
          <h3>Write a Review</h3>

          <label>Select Rating:</label>

          <label htmlFor="ratingFilter">Minimum Rating:</label>

<select
  id="ratingFilter"
  value={rating}
  onChange={(e) => setRating(Number(e.target.value))}
>
  <option value="5">5 Stars ⭐⭐⭐⭐⭐</option>
  <option value="4">4 Stars ⭐⭐⭐⭐</option>
  <option value="3">3 Stars ⭐⭐⭐</option>
  <option value="2">2 Stars ⭐⭐</option>
  <option value="1">1 Star ⭐</option>
</select>
          <textarea
            placeholder="Write your product review..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            required
          />

          <button type="submit">
            Submit Review
          </button>
        </form>

        <div className="customer-reviews">
          <h3>Customer Reviews ({reviews.length})</h3>

          {reviews.length === 0 ? (
            <p>No reviews yet. Be the first to review!</p>
          ) : (
            [...reviews].reverse().map((item) => (
              <div className="review-card" key={item.id}>
                <h4>{'⭐'.repeat(item.rating)}</h4>

                <p>{item.comment}</p>

                <small>{item.date}</small>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}

export default ProductDetails;

import React, { useEffect, useState } from 'react';

function Banner() {

  const banners = [
    {
      title: 'BIG BILLION DAYS',
      subtitle: 'Biggest Shopping Festival',
      offer: 'UP TO 80% OFF',
      description: 'Amazing deals on Electronics, Fashion and More',
      background: 'linear-gradient(120deg, #172b85, #2874f0)'
    },
    {
      title: 'SMARTPHONE SALE',
      subtitle: 'Upgrade Your Technology',
      offer: 'UP TO 40% OFF',
      description: 'Grab exciting offers on top smartphones',
      background: 'linear-gradient(120deg, #5c258d, #4389a2)'
    },
    {
      title: 'FASHION FESTIVAL',
      subtitle: 'New Fashion Collection',
      offer: 'UP TO 70% OFF',
      description: 'Discover the latest fashion trends',
      background: 'linear-gradient(120deg, #e65c00, #f9d423)'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextBanner = () => {
    setCurrentIndex((prev) =>
      (prev + 1) % banners.length
    );
  };

  const previousBanner = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + banners.length) % banners.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextBanner();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const currentBanner = banners[currentIndex];

  return (
    <div
      className="main-banner"
      style={{ background: currentBanner.background }}
    >
      <button
        className="banner-arrow left-arrow"
        onClick={previousBanner}
         aria-label="Previous banner"
      >
        ❮
      </button>

      <div className="banner-content">
        <h2>{currentBanner.title}</h2>

        <h3>{currentBanner.subtitle}</h3>

        <h1>{currentBanner.offer}</h1>

        <p>{currentBanner.description}</p>

        <button className="shop-now-btn">
          Shop Now
        </button>
      </div>

      <div className="banner-image">
        <span>🛍️</span>
        <span>📱</span>
        <span>🎧</span>
      </div>

      <button
        className="banner-arrow right-arrow"
        onClick={nextBanner}
        aria-label="Next banner"
      >
        ❯
      </button>

      <div className="banner-dots">
        {banners.map((banner, index) => (
          <span
            key={index}
            className={
              currentIndex === index ? 'active-dot' : ''
            }
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default Banner;


import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import CategoryMenu from './components/CategoryMenu';
import Banner from './components/Banner';
import ProductList from './components/ProductList';

import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import Wishlist from './pages/Wishlist';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import MyOrders from './pages/MyOrders';
import TrackOrder from './pages/TrackOrder';
import RecentlyViewed from './components/RecentlyViewed';
function Home() {
  return (
    <>
      <Navbar />
      <CategoryMenu />
      <Banner />
      <ProductList />
      <RecentlyViewed />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/cart" element={
        <>
          <Navbar />
          <Cart />
        </>
      } />

      <Route path="/product/:id" element={
        <>
          <Navbar />
          <ProductDetails />
        </>
      } />

      <Route path="/wishlist" element={
        <>
          <Navbar />
          <Wishlist />
        </>
      } />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/profile" element={
        <>
          <Navbar />
          <Profile />
        </>
      } />
<Route
  path="/checkout"
  element={
    <>
      <Navbar />
      <Checkout />
    </>
  }
/>

<Route
  path="/order-success"
  element={<OrderSuccess />}
/>
<Route
  path="/my-orders"
  element={
    <>
      <Navbar />
      <MyOrders />
    </>
  }
/>
<Route
  path="/track-order/:id"
  element={
    <>
      <Navbar />
      <TrackOrder />
    </>
  }
/>
    </Routes>
  );
}

export default App;


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem('registeredUser')
    );

    if (!savedUser) {
      alert('Please register first');
      return;
    }

    if (
      savedUser.email === email &&
      savedUser.password === password
    ) {
      localStorage.setItem('loggedInUser', JSON.stringify({
        name: savedUser.name,
        email: savedUser.email
      }));

      alert('Login successful!');
      navigate('/');
    } else {
      alert('Invalid email or password');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h2>Login</h2>
        <p>Welcome back to Flipkart!</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p>
          New to Flipkart?{' '}
          <Link to="/register">Create an Account</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;

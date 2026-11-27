
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem('loggedInUser')
  );

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');

    alert('Logged out successfully!');

    navigate('/login');
  };

  if (!user) {
    return (
      <div className="profile-page">
        <h2>Please Login First</h2>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="profile-page">

      <div className="profile-card">

        <h2>My Profile</h2>

        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <h3>{user.name}</h3>

        <p>Email: {user.email}</p>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;

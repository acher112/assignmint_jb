import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <div className="navbar-logo">
            <span className="logo-icon">📋</span>
            <h1>TaskFlow</h1>
          </div>
          <p className="navbar-subtitle">Manage Tasks Efficiently</p>
        </div>

        <div className="navbar-info">
          <div className="time-display">
            <span className="time-label">🕐</span>
            <span className="time-value" id="currentTime">--:--</span>
          </div>
          <div className="user-profile">
            <div className="avatar">22B</div>
            <div className="user-details">
              <p className="user-name">User</p>
              <p className="user-id">22bsit14sng-ops</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Update time every second
setInterval(() => {
  const timeElement = document.getElementById('currentTime');
  if (timeElement) {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    timeElement.textContent = `${hours}:${minutes}`;
  }
}, 1000);

export default Navbar;
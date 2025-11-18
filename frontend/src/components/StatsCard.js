import React from 'react';
import './StatsCard.css';

function StatsCard({ icon, label, value, color }) {
  return (
    <div className={`stats-card stats-card-${color}`}>
      <div className="stats-icon">{icon}</div>
      <div className="stats-content">
        <p className="stats-label">{label}</p>
        <h3 className="stats-value">{value}</h3>
      </div>
      <div className="stats-bg-decoration"></div>
    </div>
  );
}

export default StatsCard;
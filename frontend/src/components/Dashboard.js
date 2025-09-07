import React from "react";
import "./Dashboard.css";

function Dashboard({ user }) {
  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Welcome, {user.name} 🎉</h2>
        <div className="dashboard-info">📧 Email: {user.email}</div>
        <div className="dashboard-info">📱 Phone: {user.phone}</div>
        <div className="dashboard-info">🎂 Date of Birth: {user.dob}</div>
      </div>
    </div>
  );
}

export default Dashboard;

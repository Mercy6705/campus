// src/components/DashboardNavbar.jsx
import React from "react";
import "./DashboardNavbar.css";

function DashboardNavbar() {
  return (
    <nav className="dashboard-nav">
      <ul>
        <li><a href="#colleges">Colleges</a></li>
        <li><a href="#courses">Courses</a></li>
        <li><a href="#cutoff2023">Cutoff 2023</a></li>
        <li><a href="#cutoff2024">Cutoff 2024</a></li>
      </ul>
    </nav>
  );
}

export default DashboardNavbar;

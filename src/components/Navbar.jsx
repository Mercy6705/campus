import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <header className="header">
      <div className="logo">
        <h1>Campus Logics</h1>
        <span>| Andhra Pradesh</span>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/branches">Branches</Link>
     
        <Link to="/dashboard">Dashboard</Link>
      </nav>
    </header>
  );
}

export default Navbar;

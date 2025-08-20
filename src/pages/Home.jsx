import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  const handleOpen = () => {
    navigate('/dashboard');
  };

  return (
    <div className="home-container">
      <div className="main-content">
        <h2 className="title-text">Welcome to Campus Logics</h2>
        <button className="open-button" onClick={handleOpen}>Open</button>
      </div>
    </div>
  );
}

export default Home;

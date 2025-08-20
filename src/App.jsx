import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Branches from './pages/Branches';
import Dashboard from './pages/Dashboard';
import Colleges from './pages/Colleges';
import Courses from './pages/Courses';
import Cutoff2023 from './pages/Cutoff2023';
import Cutoff2024 from './pages/Cutoff2024';

import './App.css'; // global background styles

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Dashboard-specific Pages */}
        <Route path="/colleges" element={<Colleges />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/cutoff-2023" element={<Cutoff2023 />} />
        <Route path="/cutoff-2024" element={<Cutoff2024 />} />
      </Routes>
    </Router>
  );
}

export default App;

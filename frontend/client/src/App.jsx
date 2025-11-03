// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage'

function App() {
  return (
    <Routes>
      {/* http://localhost:5173/ */}
      <Route path="/" element={<h1>Welcome to QualiNexus (Home Page)</h1>} />
      
      {/* http://localhost:5173/login */}
      <Route path="/login" element={<LoginPage />} />
      
      {/* http://localhost:5173/register */}
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}

export default App;
// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// 1. BrowserRouter import
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. App <BrowserRouter> cover */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
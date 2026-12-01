import React from 'react';
import ReactDOM from 'react-dom/client';
// BrowserRouter est déclaré une seule fois à la racine de l'application.
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
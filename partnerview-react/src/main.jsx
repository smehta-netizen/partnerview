import React from 'react';
import { createRoot } from 'react-dom/client';
import * as XLSX from 'xlsx';
import App from './App';
import './styles/app.css';

// The DRD import and export read window.XLSX (in the canvas prototype it was a script tag).
window.XLSX = XLSX;

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App accent="#6A4FE0" ground="#F6F5FB" />
  </React.StrictMode>
);

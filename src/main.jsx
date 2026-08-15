import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { injectStructuredData } from './seo/structuredData';
import './index.css';

// LocalBusiness JSON-LD, built from config/business.js so it can never
// drift from the contact details shown on the page.
injectStructuredData();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

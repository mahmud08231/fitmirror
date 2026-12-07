import React from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element was not found.');

createRoot(rootElement).render(
  <React.StrictMode>
    <AppProvider>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2800,
          style: { background: '#171717', color: '#FAF8F5', borderRadius: '14px', fontSize: '12px', padding: '14px 18px' },
          success: { iconTheme: { primary: '#B58B63', secondary: '#171717' } },
        }}
      />
    </AppProvider>
  </React.StrictMode>,
);

import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// Registra service worker (PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(reg => {
      console.log('ServiceWorker registrado:', reg.scope);
    }).catch(err => {
      console.warn('Error registrando serviceWorker:', err);
    });
  });
}

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

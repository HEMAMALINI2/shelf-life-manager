import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { StateProvider } from './context/StateContext.jsx';
import './index.css';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <StateProvider>
      <App />
    </StateProvider>
  </React.StrictMode>
);

// main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AudioProvider } from './context/audioContext.jsx'
import './index.css'

// Créez la racine et rendez l'application
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <AudioProvider>
    <App />
  </AudioProvider>
);
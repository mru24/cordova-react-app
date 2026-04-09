import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = createRoot(document.getElementById('root'));

// Create a function to start React
const startApp = (coords = null) => {
  root.render(
    <StrictMode>
      <App initialCoords={coords} />
    </StrictMode>
  );
};

document.addEventListener('deviceready', () => {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      // Start React with the real data
      startApp({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    },
    (err) => {
      console.error(err);
      // Start React anyway so the user doesn't see a blank screen
      startApp();
    }
  );
}, false);
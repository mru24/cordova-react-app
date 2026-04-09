import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

document.addEventListener('deviceready', () => {
  console.log('CORDOVA onDeviceReady');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      console.log('Lat:', pos.coords.latitude);
      console.log('Lng:', pos.coords.longitude);
    },
    (err) => {
      console.error(err);
    }
  );
});

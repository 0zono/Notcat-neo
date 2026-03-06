import L from 'leaflet';

/**
 * Custom Map Icons
 */

/**
 * Create a colored marker icon
 */
export const createIcon = (color: string) => new L.Icon({
  iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

/**
 * Corporate building icon
 */
export const corporateIcon = new L.DivIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #1e293b; border: 2px solid white; width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px rgba(0,0,0,0.3);">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4 8 4v14"/><path d="M17 21v-8.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V21"/><path d="M14 7h1"/><path d="M8 7h1"/><path d="M14 11h1"/><path d="M8 11h1"/></svg>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

// Pre-defined colored icons
export const redIcon = createIcon('red');        // Fraud/Alert
export const orangeIcon = createIcon('orange');  // Investigating
export const blueIcon = createIcon('blue');      // Well
export const greenIcon = createIcon('green');    // Active
export const greyIcon = createIcon('grey');      // Inactive

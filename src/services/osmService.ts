/**
 * OpenStreetMap Service
 * Handles fetching building data from OSM
 */

import { Building, Territory } from '../types';
import { MAP_CONFIG } from '../config/constants';

interface OSMElement {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  tags?: Record<string, string>;
  geometry?: Array<{ lat: number; lon: number }>;
  center?: { lat: number; lon: number };
}

interface OSMResponse {
  elements: OSMElement[];
}

/**
 * Generate mock buildings for testing
 */
const generateMockBuildings = (count: number = 150): Building[] => {
  const [centerLat, centerLng] = MAP_CONFIG.DEFAULT_CENTER;
  const buildings: Building[] = [];
  
  for (let i = 0; i < count; i++) {
    // Spread around center (roughly 0.05 degrees = ~5.5km radius)
    const lat = centerLat + (Math.random() - 0.5) * 0.05;
    const lng = centerLng + (Math.random() - 0.5) * 0.05;
    
    buildings.push({
      id: `bld-${i + 1000}`,
      lat,
      lng,
      address: `Rua ${Math.floor(Math.random() * 100)}, ${Math.floor(Math.random() * 1000)}`,
      type: 'residential',
      polygon: [
        [lat, lng],
        [lat + 0.0001, lng],
        [lat + 0.0001, lng + 0.0001],
        [lat, lng + 0.0001],
        [lat, lng]
      ]
    });
  }
  
  return buildings;
};

/**
 * Generate mock territories
 */
const generateMockTerritories = (): Territory[] => {
  const [centerLat, centerLng] = MAP_CONFIG.DEFAULT_CENTER;
  
  return [
    {
      id: 'terr-1',
      name: 'Zona Norte',
      coordinates: [
        [centerLat + 0.01, centerLng - 0.02],
        [centerLat + 0.03, centerLng - 0.01],
        [centerLat + 0.02, centerLng + 0.01],
        [centerLat, centerLng],
      ]
    },
    {
      id: 'terr-2',
      name: 'Zona Sul',
      coordinates: [
        [centerLat, centerLng],
        [centerLat - 0.02, centerLng + 0.01],
        [centerLat - 0.03, centerLng - 0.01],
        [centerLat - 0.01, centerLng - 0.02],
      ]
    }
  ];
};

/**
 * Fetch residential building data from OpenStreetMap
 * Falls back to mock data if OSM fails
 */
export const fetchResidentialData = async (
  bbox?: string
): Promise<{ buildings: Building[]; territories: Territory[] }> => {
  // If no bbox provided, use mock data
  if (!bbox) {
    console.log('No bbox provided, using mock data');
    return {
      buildings: generateMockBuildings(),
      territories: generateMockTerritories()
    };
  }

  const query = `
    [out:json][timeout:25];
    (
      way["building"="residential"](${bbox});
      way["building"="house"](${bbox});
    );
    out center;
  `;

  try {
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      body: query,
    });

    if (!response.ok) {
      console.warn('OSM API failed, falling back to mock data');
      return {
        buildings: generateMockBuildings(),
        territories: generateMockTerritories()
      };
    }

    const data: OSMResponse = await response.json();
    
    const buildings = data.elements
      .filter(el => el.center)
      .map((el) => ({
        id: `osm-${el.id}`,
        lat: el.center!.lat,
        lng: el.center!.lon,
        address: el.tags?.['addr:street'] 
          ? `${el.tags['addr:street']}, ${el.tags['addr:housenumber'] || 'S/N'}`
          : undefined,
        type: el.tags?.building || 'residential',
        polygon: el.geometry?.map(g => [g.lat, g.lon] as [number, number]) || []
      }));
    
    return {
      buildings: buildings.length > 0 ? buildings : generateMockBuildings(),
      territories: generateMockTerritories()
    };
  } catch (error) {
    console.error('Error fetching OSM data, using mock data:', error);
    return {
      buildings: generateMockBuildings(),
      territories: generateMockTerritories()
    };
  }
};

/**
 * Convert coordinates to bounding box string
 */
export const coordinatesToBBox = (
  south: number,
  west: number,
  north: number,
  east: number
): string => {
  return `${south},${west},${north},${east}`;
};

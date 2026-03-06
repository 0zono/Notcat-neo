/**
 * Application Constants
 */

// Map Configuration
export const MAP_CONFIG = {
  DEFAULT_CENTER: [-15.5990, -56.0949] as [number, number], // Cuiabá, MT
  DEFAULT_ZOOM: 13,
  TILE_LAYER: {
    URL: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }
};

// Mock Data Constants
export const FIRST_NAMES = [
  "Carlos", "Ana", "João", "Maria", "Pedro", "Lucia", "Paulo", "Fernanda", 
  "Rafael", "Juliana", "Marcos", "Beatriz", "Lucas", "Mariana", "Gabriel", 
  "Camila", "Mateus", "Larissa", "Gustavo", "Amanda", "Roberto", "Cláudia", 
  "Ricardo", "Patrícia"
];

export const LAST_NAMES = [
  "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", 
  "Pereira", "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Carvalho", 
  "Almeida", "Lopes", "Soares", "Fernandes", "Vieira", "Barbosa", "Nunes", 
  "Moreira", "Cardoso", "Teixeira"
];

// API Configuration
export const API_CONFIG = {
  GEMINI_API_KEY: typeof process !== 'undefined' && process.env ? process.env.GEMINI_API_KEY || '' : '',
  OSM_API_URL: 'https://overpass-api.de/api/interpreter'
};

// Application Info
export const APP_INFO = {
  NAME: 'NotCat.sys',
  VERSION: '1.0.0',
  DESCRIPTION: 'Sistema de Integridade de Concessionárias de Água'
};

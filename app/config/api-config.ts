// Configuración de la API
export const API_CONFIG = {
  baseUrl: 'http://localhost:3001', // Cambia esta URL según tu configuración
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};

// Función para obtener la URL base de la API
export const getApiBaseUrl = () => {
  return process.env.CMS_API_BASE_URL || API_CONFIG.baseUrl;
};


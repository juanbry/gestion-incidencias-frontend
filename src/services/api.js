const API_BASE_URL = 'https://gestionincidencia-hccsbuaug7axgdbs.brazilsouth-01.azurewebsites.net/api';

// Función genérica para hacer peticiones HTTP con mejor manejo de errores
const fetchApi = async (endpoint, options = {}) => {
  try {
    // Añadir timeout para evitar esperas infinitas
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 segundos timeout

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorMessage = `Error ${response.status}: ${response.statusText}`;
      
      try {
        const errorData = await response.json();
        if (errorData.message) {
          errorMessage = errorData.message;
        }
      } catch (error) {
        error// Si no se puede parsear la respuesta como JSON, usar el mensaje por defecto
      }
      
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('La solicitud tardó demasiado tiempo. Por favor, verifica tu conexión.');
    } else if (error.name === 'TypeError') {
      throw new Error('No se pudo conectar al servidor. Verifica tu conexión a internet.');
    }
    throw error;
  }
};

// Servicio para alumnos
export const alumnosService = {
  async getAll() {
    return await fetchApi('/Alumno/listar');
  },

  async getById(id) {
    return await fetchApi(`/Alumno/${id}`);
  },

  async getByGrado(grado) {
    return await fetchApi(`/Alumno/por-grado?Grado=${grado}`);
  },
};

// Servicio para incidencias
export const incidenciasService = {
  async getAll() {
    return await fetchApi('/Incidencia/listaIncidencias');
  },

  async getNoResueltas() {
    return await fetchApi('/Incidencia/listaIncidenciasNoResueltas');
  },

  async getResueltas() {
    return await fetchApi('/Incidencia/listaIncidenciasResueltas');
  },

  async getByFecha(fechaInicio, fechaFin) {
    return await fetchApi(`/Incidencia/listaPorFecha?fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`);
  },

  async getById(id) {
    return await fetchApi(`/Incidencia/findById?id=${id}`);
  },

  async create(incidenciaData) {
    return await fetchApi('/Incidencia/Crear', {
      method: 'POST',
      body: JSON.stringify(incidenciaData),
    });
  },
};

// Servicio para soporte
export const soporteService = {
  async resolverIncidencia(id) {
    return await fetchApi(`/Soporte/resolver/${id}`, {
      method: 'POST',
    });
  },

  async getTopAlumnos() {
    return await fetchApi('/Soporte/top-alumnos');
  },
};

// Servicio para login
export const loginService = {
  async login(credentials) {
    return await fetchApi('/Login/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },
};


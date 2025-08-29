import React, { useState, useEffect } from 'react';
import './PageStyles.css';
import { incidenciasService } from '../services/api';
import { RefreshCw, WifiOff } from 'lucide-react';

const ListaIncidenciasPage = () => {
  const [incidencias, setIncidencias] = useState([]);
  const [filtroTipo, setFiltroTipo] = useState('Todos');
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchIncidencias = async () => {
      try {
        const data = await incidenciasService.getAll();
        setIncidencias(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIncidencias();
  }, [retryCount]);

  const tipos = ['Todos', 'Leve', 'Moderada', 'Grave', 'Otro'];
  const estados = ['Todos', 'Pendiente', 'En Proceso', 'Resuelto'];

  const incidenciasFiltradas = incidencias.filter(inc => {
    return (filtroTipo === 'Todos' || inc.tipo === filtroTipo) &&
           (filtroEstado === 'Todos' || inc.estado === filtroEstado);
  });

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryCount(prev => prev + 1);
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Lista de Incidencias</h1>
          <p>Cargando incidencias...</p>
        </div>
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Lista de Incidencias</h1>
          <p>Error al cargar las incidencias</p>
        </div>
        <div className="error-container">
          <WifiOff size={48} className="error-icon" />
          <h3>Error de conexión</h3>
          <p className="error-message">{error}</p>
          <div className="error-actions">
            <button onClick={handleRetry} className="btn btn-primary">
              <RefreshCw size={18} />
              Reintentar
            </button>
            <button 
              onClick={() => setError(null)} 
              className="btn btn-secondary"
            >
              Usar datos de ejemplo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Lista de Incidencias</h1>
        <p>Visualiza todas las incidencias registradas en el sistema.</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Filtros</h3>
        </div>
        <div className="card-content">
          <div className="filtros-container">
            <div className="filtro-group">
              <label htmlFor="filtro-tipo">Filtrar por tipo:</label>
              <select id="filtro-tipo" value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
                {tipos.map(tipo => (
                  <option key={tipo} value={tipo}>{tipo}</option>
                ))}
              </select>
            </div>

            <div className="filtro-group">
              <label htmlFor="filtro-estado">Filtrar por estado:</label>
              <select id="filtro-estado" value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
                {estados.map(estado => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Resultados ({incidenciasFiltradas.length})</h3>
        </div>
        <div className="card-content">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID Incidencia</th>
                  <th>Alumno</th>
                  <th>Tipo</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {incidenciasFiltradas.map((inc) => {
                  const fechaCreacion = new Date(inc.fechaCreacion);
                  const fecha = fechaCreacion.toLocaleDateString();
                  const hora = fechaCreacion.toLocaleTimeString();
                  
                  return (
                    <tr key={inc.idIncidencia}>
                      <td data-label="ID Incidencia">{inc.idIncidencia}</td>
                      <td data-label="Alumno">
                        {inc.alumno ? `${inc.alumno.nombre} ${inc.alumno.apellidos}` : 'N/A'}
                      </td>
                      <td data-label="Tipo">{inc.tipo}</td>
                      <td data-label="Fecha">{fecha}</td>
                      <td data-label="Hora">{hora}</td>
                      <td data-label="Estado">
                        <span className={`status-badge status-${inc.estado.toLowerCase().replace(' ', '-')}`}>
                          {inc.estado}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListaIncidenciasPage;
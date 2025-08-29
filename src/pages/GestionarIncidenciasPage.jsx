import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PageStyles.css';
import { incidenciasService, soporteService } from '../services/api';
import { RefreshCw, WifiOff } from 'lucide-react';

const GestionarIncidenciasPage = () => {
  const [activeTab, setActiveTab] = useState('Pendiente');
  const [incidencias, setIncidencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const navigate = useNavigate();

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

  const filteredIncidencias = incidencias.filter(inc => inc.estado === activeTab);

  const handleStatusChange = async (id, newStatus) => {
    try {
      if (newStatus === 'Resuelto') {
        await soporteService.resolverIncidencia(id);
        
        setIncidencias(prev => 
          prev.map(inc => 
            inc.idIncidencia === id ? { ...inc, estado: 'Resuelto' } : inc
          )
        );
      } else {
        setError('Solo es posible cambiar el estado a "Resuelto" en este momento');
      }
    } catch (err) {
      setError('Error al actualizar el estado: ' + err.message);
    }
  };

  const handleViewDetails = (incidencia) => {
    navigate('/detalle-incidencia', { state: { incidencia } });
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryCount(prev => prev + 1);
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Gestionar Incidencias</h1>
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
          <h1>Gestionar Incidencias</h1>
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
        <h1>Gestionar Incidencias</h1>
        <p>Visualiza y actualiza el estado de las incidencias registradas.</p>
      </div>

      <div className="tabs-container">
        <div className="tabs">
          <button 
            className={activeTab === 'Pendiente' ? 'active' : ''} 
            onClick={() => setActiveTab('Pendiente')}
          >
            Pendientes
          </button>
          <button 
            className={activeTab === 'En Proceso' ? 'active' : ''} 
            onClick={() => setActiveTab('En Proceso')}
          >
            En Proceso
          </button>
          <button 
            className={activeTab === 'Resuelto' ? 'active' : ''} 
            onClick={() => setActiveTab('Resuelto')}
          >
            Resueltas
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Incidencias {activeTab.toLowerCase()}</h3>
          <span className="badge">{filteredIncidencias.length}</span>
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
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredIncidencias.map((inc) => {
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
                      <td data-label="Acciones">
                        <div className="action-buttons">
                          {inc.estado !== 'Resuelto' && (
                            <button 
                              className="btn btn-success btn-sm"
                              onClick={() => handleStatusChange(inc.idIncidencia, 'Resuelto')}
                            >
                              Resolver
                            </button>
                          )}
                          <button 
                            className="btn btn-info btn-sm"
                            onClick={() => handleViewDetails(inc)}
                          >
                            Ver
                          </button>
                        </div>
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

export default GestionarIncidenciasPage;
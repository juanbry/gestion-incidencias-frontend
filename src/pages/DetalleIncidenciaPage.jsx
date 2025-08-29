import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './PageStyles.css';
import { soporteService } from '../services/api';

const DetalleIncidenciaPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const incidencia = state?.incidencia;
  const [estado, setEstado] = useState(incidencia?.estado || '');
  const [notas, setNotas] = useState(incidencia?.notas || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState('');

  if (!incidencia) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Incidencia no encontrada</h1>
          <button onClick={() => navigate('/gestionar-incidencias')} className="btn btn-secondary">
            Volver
          </button>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Solo permitimos cambiar a Resuelto usando el endpoint de Soporte
      if (estado === 'Resuelto' && incidencia.estado !== 'Resuelto') {
        await soporteService.resolverIncidencia(incidencia.idIncidencia);
        setSuccess('Incidencia marcada como resuelta correctamente');
      } else if (estado !== incidencia.estado) {
        // Para otros cambios de estado, no hay endpoint, así que mostramos error
        throw new Error('Solo es posible cambiar el estado a "Resuelto"');
      } else {
        // Si no hay cambio de estado, solo mostramos un mensaje
        setSuccess('No se realizaron cambios');
      }

      setTimeout(() => {
        navigate('/gestionar-incidencias');
      }, 1500);
    } catch (err) {
      setError('Error al guardar los cambios: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const fechaCreacion = new Date(incidencia.fechaCreacion);
  const fecha = fechaCreacion.toLocaleDateString();
  const hora = fechaCreacion.toLocaleTimeString();

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Detalle de Incidencia</h1>
            <p>ID: {incidencia.idIncidencia}</p>
          </div>
          <button onClick={() => navigate('/gestionar-incidencias')} className="btn btn-secondary">
            Volver
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Información de la Incidencia</h3>
        </div>
        <div className="card-content">
          <div className="form-grid">
            <div className="detail-group">
              <label>Alumno</label>
              <p>{incidencia.alumno ? `${incidencia.alumno.nombre} ${incidencia.alumno.apellidos}` : 'N/A'}</p>
            </div>

            <div className="detail-group">
              <label>Tipo de Incidencia</label>
              <p>{incidencia.tipo}</p>
            </div>

            <div className="detail-group">
              <label>Fecha de Creación</label>
              <p>{fecha} a las {hora}</p>
            </div>

            <div className="form-group">
              <label htmlFor="estado">Estado</label>
              <select 
                id="estado" 
                value={estado} 
                onChange={(e) => setEstado(e.target.value)}
                className={`status-select status-${estado.toLowerCase().replace(' ', '-')}`}
              >
                <option value="Pendiente">Pendiente</option>
                <option value="En Proceso">En Proceso</option>
                <option value="Resuelto">Resuelto</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="notas">Notas Adicionales</label>
              <textarea 
                id="notas" 
                rows="3" 
                value={notas} 
                onChange={(e) => setNotas(e.target.value)} 
                placeholder="Agrega notas adicionales sobre esta incidencia..."
              ></textarea>
            </div>

            <div className="detail-group full-width">
              <label>Descripción Original</label>
              <p className="description-text">{incidencia.descripcion}</p>
            </div>
          </div>

          <div className="action-buttons">
            <button 
              onClick={handleSave} 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Guardando...' : 'Guardar Cambios'}
            </button>
            <button 
              onClick={() => navigate('/gestionar-incidencias')} 
              className="btn btn-secondary"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetalleIncidenciaPage;
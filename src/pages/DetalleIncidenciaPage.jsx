import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './PageStyles.css';

const DetalleIncidenciaPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const incidencia = state?.incidencia;
  const [estado, setEstado] = useState(incidencia?.estado || '');
  const [notas, setNotas] = useState(incidencia?.notas || '');

  if (!incidencia) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Incidencia no encontrada</h1>
          <button onClick={() => navigate('/gestionar-incidencias')} className="back-button">
            Volver
          </button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    // Aquí iría la lógica para guardar los cambios
    console.log('Estado actualizado:', estado);
    console.log('Notas agregadas:', notas);
    navigate('/gestionar-incidencias');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Detalle de Incidencia</h1>
            <p>ID: {incidencia.id}</p>
          </div>
          <button onClick={() => navigate('/gestionar-incidencias')} className="back-button">
            Volver
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Información de la Incidencia</h3>
        </div>
        <div className="card-content">
          <div className="form-grid">
            <div className="detail-group">
              <label>ID del Alumno</label>
              <p>{incidencia.alumnoId}</p>
            </div>

            <div className="detail-group">
              <label>Tipo de Incidencia</label>
              <p>{incidencia.tipo}</p>
            </div>

            <div className="detail-group">
              <label>Fecha</label>
              <p>{incidencia.fecha}</p>
            </div>

            <div className="detail-group">
              <label>Hora</label>
              <p>{incidencia.hora}</p>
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
                <option value="Resuelta">Resuelta</option>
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

          <button onClick={handleSave} className="submit-button">
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetalleIncidenciaPage;
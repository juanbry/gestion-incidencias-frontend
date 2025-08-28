import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PageStyles.css';

const incidencias = [
  { id: 'INC001', alumnoId: 'ALU002', tipo: 'Moderada', fecha: '2025-08-26', hora: '08:30', estado: 'Pendiente', descripcion: 'El alumno llegó tarde a clase' },
  { id: 'INC002', alumnoId: 'ALU004', tipo: 'Leve', fecha: '2025-08-25', hora: '09:15', estado: 'Resuelta', descripcion: 'No trajo el material necesario' },
  { id: 'INC003', alumnoId: 'N/A', tipo: 'Otro', fecha: '2025-08-24', hora: '10:45', estado: 'En Proceso', descripcion: 'Problema de infraestructura en el aula' },
  { id: 'INC004', alumnoId: 'ALU001', tipo: 'Grave', fecha: '2025-08-22', hora: '14:20', estado: 'Pendiente', descripcion: 'Falta de respeto a profesor' },
];

const GestionarIncidenciasPage = () => {
  const [activeTab, setActiveTab] = useState('Pendiente');
  const [incidenciasData, setIncidenciasData] = useState(incidencias);
  const navigate = useNavigate();

  const filteredIncidencias = incidenciasData.filter(inc => inc.estado === activeTab);

  const handleStatusChange = (id, newStatus) => {
    setIncidenciasData(prev => 
      prev.map(inc => 
        inc.id === id ? { ...inc, estado: newStatus } : inc
      )
    );
  };

  const handleViewDetails = (incidencia) => {
    navigate('/detalle-incidencia', { state: { incidencia } });
  };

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
            className={activeTab === 'Resuelta' ? 'active' : ''} 
            onClick={() => setActiveTab('Resuelta')}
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
                  <th>ID Alumno</th>
                  <th>Tipo</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredIncidencias.map((inc) => (
                  <tr key={inc.id}>
                    <td data-label="ID Incidencia">{inc.id}</td>
                    <td data-label="ID Alumno">{inc.alumnoId}</td>
                    <td data-label="Tipo">{inc.tipo}</td>
                    <td data-label="Fecha">{inc.fecha}</td>
                    <td data-label="Hora">{inc.hora}</td>
                    <td data-label="Estado">
                      <select 
                        value={inc.estado} 
                        onChange={(e) => handleStatusChange(inc.id, e.target.value)}
                        className={`status-select status-${inc.estado.toLowerCase().replace(' ', '-')}`}
                      >
                        <option value="Pendiente">Pendiente</option>
                        <option value="En Proceso">En Proceso</option>
                        <option value="Resuelta">Resuelta</option>
                      </select>
                    </td>
                    <td data-label="Acciones">
                      <div className="action-buttons">
                        <button 
                          className="action-button view-button"
                          onClick={() => handleViewDetails(inc)}
                        >
                          Ver
                        </button>
                        <button 
                          className="action-button edit-button"
                          onClick={() => handleViewDetails(inc)}
                        >
                          Editar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestionarIncidenciasPage;
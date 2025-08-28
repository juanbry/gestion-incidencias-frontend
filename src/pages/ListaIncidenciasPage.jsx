import React, { useState } from 'react';
import './PageStyles.css';

const incidencias = [
  { id: 'INC001', alumnoId: 'ALU002', tipo: 'Moderada', fecha: '2025-08-26', hora: '08:30', estado: 'Pendiente' },
  { id: 'INC002', alumnoId: 'ALU004', tipo: 'Leve', fecha: '2025-08-25', hora: '09:15', estado: 'Resuelta' },
  { id: 'INC003', alumnoId: 'N/A', tipo: 'Otro', fecha: '2025-08-24', hora: '10:45', estado: 'En Proceso' },
  { id: 'INC004', alumnoId: 'ALU001', tipo: 'Grave', fecha: '2025-08-22', hora: '14:20', estado: 'Pendiente' },
];

const ListaIncidenciasPage = () => {
  const [filtroTipo, setFiltroTipo] = useState('Todos');
  const [filtroEstado, setFiltroEstado] = useState('Todos');

  const tipos = ['Todos', 'Leve', 'Moderada', 'Grave', 'Otro'];
  const estados = ['Todos', 'Pendiente', 'En Proceso', 'Resuelta'];

  const incidenciasFiltradas = incidencias.filter(inc => {
    return (filtroTipo === 'Todos' || inc.tipo === filtroTipo) &&
           (filtroEstado === 'Todos' || inc.estado === filtroEstado);
  });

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
                  <th>ID Alumno</th>
                  <th>Tipo</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {incidenciasFiltradas.map((inc) => (
                  <tr key={inc.id}>
                    <td data-label="ID Incidencia">{inc.id}</td>
                    <td data-label="ID Alumno">{inc.alumnoId}</td>
                    <td data-label="Tipo">{inc.tipo}</td>
                    <td data-label="Fecha">{inc.fecha}</td>
                    <td data-label="Hora">{inc.hora}</td>
                    <td data-label="Estado">
                      <span className={`status-badge status-${inc.estado.toLowerCase().replace(' ', '-')}`}>
                        {inc.estado}
                      </span>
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

export default ListaIncidenciasPage;
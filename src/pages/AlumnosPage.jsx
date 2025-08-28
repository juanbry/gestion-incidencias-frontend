import React from 'react';
import './PageStyles.css';

const alumnos = [
  { id: 'ALU001', nombre: 'Carlos', apellido: 'Gomez', grado: '1ro' },
  { id: 'ALU002', nombre: 'Ana', apellido: 'Martinez', grado: '2do' },
  { id: 'ALU003', nombre: 'Luis', apellido: 'Hernandez', grado: '3ro' },
  { id: 'ALU004', nombre: 'Maria', apellido: 'Rodriguez', grado: '4to' },
  { id: 'ALU005', nombre: 'Sofia', apellido: 'Perez', grado: '5to' },
];

const AlumnosPage = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Listado de Alumnos</h1>
        <p>Visualiza todos los alumnos registrados en el sistema.</p>
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID Alumno</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Grado</th>
            </tr>
          </thead>
          <tbody>
            {alumnos.map((alumno) => (
              <tr key={alumno.id}>
                <td data-label="ID Alumno">{alumno.id}</td>
                <td data-label="Nombre">{alumno.nombre}</td>
                <td data-label="Apellido">{alumno.apellido}</td>
                <td data-label="Grado">{alumno.grado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlumnosPage;
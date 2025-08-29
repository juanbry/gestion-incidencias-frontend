import React, { useState, useEffect } from 'react';
import './PageStyles.css';
import { alumnosService } from '../services/api';
import { Search } from 'lucide-react';

const AlumnosPage = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [filteredAlumnos, setFilteredAlumnos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlumnos = async () => {
      try {
        const data = await alumnosService.getAll();
        setAlumnos(data);
        setFilteredAlumnos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAlumnos();
  }, []);

  // Filtrar alumnos en tiempo real
  useEffect(() => {
    if (searchTerm === '') {
      setFilteredAlumnos(alumnos);
    } else {
      const filtered = alumnos.filter(alumno => 
        `${alumno.nombre} ${alumno.apellidos}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alumno.dni.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alumno.grado.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredAlumnos(filtered);
    }
  }, [searchTerm, alumnos]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Listado de Alumnos</h1>
          <p>Cargando alumnos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Listado de Alumnos</h1>
          <p className="error-message">Error al cargar los alumnos: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Listado de Alumnos</h1>
        <p>Visualiza todos los alumnos registrados en el sistema.</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Buscar Alumnos</h3>
        </div>
        <div className="card-content">
          <div className="search-container">
            <div className="search-input-wrapper">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Buscar por nombre, apellido, DNI o grado..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="search-results-count">
              {filteredAlumnos.length} de {alumnos.length} alumnos encontrados
            </div>
          </div>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID Alumno</th>
              <th>Nombre</th>
              <th>Apellidos</th>
              <th>DNI</th>
              <th>Email</th>
              <th>Grado</th>
            </tr>
          </thead>
          <tbody>
            {filteredAlumnos.map((alumno) => (
              <tr key={alumno.idAlumno}>
                <td data-label="ID Alumno">{alumno.idAlumno}</td>
                <td data-label="Nombre">{alumno.nombre}</td>
                <td data-label="Apellidos">{alumno.apellidos}</td>
                <td data-label="DNI">{alumno.dni}</td>
                <td data-label="Email">{alumno.email}</td>
                <td data-label="Grado">{alumno.grado}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredAlumnos.length === 0 && searchTerm && (
          <div className="no-results-message">
            No se encontraron alumnos que coincidan con "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  );
};

export default AlumnosPage;
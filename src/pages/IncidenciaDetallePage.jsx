import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FileText, ArrowLeft, Save } from 'lucide-react';
// import axios from 'axios'; // Eliminado porque no se usa
import './IncidenciaDetallePage.css';

// Datos de ejemplo para simular la respuesta del backend
const mockIncidenciasDB = [
  { idIncidencia: 15, descripcion: "Problema acceso plataforma", estado: "Pendiente", tipo: "Acceso", fechaCreacion: "2025-08-27T10:15:00Z", usuarioId: 3, alumnoId: 12, alumno: { idAlumno: 12, nombre: "Juan", apellidos: "Perez", grado: "5to Secundaria" } },
  { idIncidencia: 16, descripcion: "El alumno llegó tarde", estado: "Pendiente", tipo: "Disciplina", fechaCreacion: "2025-08-26T11:00:00Z", usuarioId: 4, alumnoId: 5, alumno: { idAlumno: 5, nombre: "Ana", apellidos: "Gomez", grado: "3ro Secundaria" } },
  { idIncidencia: 17, descripcion: "Falla en el proyector del aula 202", estado: "En Proceso", tipo: "General", fechaCreacion: "2025-08-25T14:30:00Z", usuarioId: 3, alumnoId: null, alumno: null },
  { idIncidencia: 18, descripcion: "Conflicto entre alumnos en el patio", estado: "En Proceso", tipo: "Disciplina", fechaCreacion: "2025-08-24T09:00:00Z", usuarioId: 4, alumnoId: 7, alumno: { idAlumno: 7, nombre: "Luis", apellidos: "Diaz", grado: "2do Secundaria" } },
  { idIncidencia: 19, descripcion: "Necesita reset de contraseña de su cuenta", estado: "Resuelta", tipo: "Acceso", fechaCreacion: "2025-08-23T16:00:00Z", usuarioId: 3, alumnoId: 10, alumno: { idAlumno: 10, nombre: "Sofia", apellidos: "Rojas", grado: "4to Secundaria" } },
  { idIncidencia: 20, descripcion: "Dudas sobre el examen de física", estado: "Resuelta", tipo: "Academico", fechaCreacion: "2025-08-22T10:00:00Z", usuarioId: 4, alumnoId: 5, alumno: { idAlumno: 5, nombre: "Ana", apellidos: "Gomez", grado: "3ro Secundaria" } },
];

const IncidenciaDetallePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incidencia, setIncidencia] = useState(null);
  const [estado, setEstado] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIncidencia = async () => {
      try {
        const fetchedIncidencia = mockIncidenciasDB.find(inc => inc.idIncidencia === parseInt(id));

        if (fetchedIncidencia) {
          setIncidencia(fetchedIncidencia);
          setEstado(fetchedIncidencia.estado);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchIncidencia();
  }, [id]);

  const handleGuardarCambios = async (e) => {
    e.preventDefault();
    try {
      console.log(`Simulando la actualización del estado de la incidencia ${id}. Nuevo estado: ${estado}`);
      setIncidencia(prev => ({ ...prev, estado }));
      alert('Estado de la incidencia actualizado.');
    } catch (error) {
      console.error('Error al actualizar la incidencia:', error.response?.data || error.message);
      alert('Error al actualizar la incidencia. Por favor, revisa la consola para más detalles.');
    }
  };
  
  const handleBack = () => {
    navigate('/gestionar-incidencias');
  };

  if (isLoading) {
    return <div className="loading-message">Cargando detalles...</div>;
  }

  if (!incidencia) {
    return <div className="no-data-message">Incidencia no encontrada.</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <FileText size={36} style={{ color: 'var(--primary-color)' }} />
        <div>
          <h1 className="font-heading">Detalles de la Incidencia: INC{incidencia.idIncidencia.toString().padStart(3, '0')}</h1>
          <p>Revisa y actualiza la información de esta incidencia.</p>
        </div>
      </div>
      
      <div className="detail-card">
        <form onSubmit={handleGuardarCambios} className="detail-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Tipo de Incidencia</label>
              <input type="text" value={incidencia.tipo} readOnly className="read-only" />
            </div>
            <div className="form-group">
              <label>Fecha de Registro</label>
              <input type="text" value={new Date(incidencia.fechaCreacion).toLocaleDateString()} readOnly className="read-only" />
            </div>
            <div className="form-group full-width">
              <label>Descripción</label>
              <textarea rows="5" value={incidencia.descripcion} readOnly className="read-only"></textarea>
            </div>
          </div>
          
          {incidencia.alumno && (
            <div className="detail-section">
              <h3 className="section-title font-heading">Datos del Alumno</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>Nombre Completo</label>
                  <input type="text" value={`${incidencia.alumno.nombre} ${incidencia.alumno.apellidos}`} readOnly className="read-only" />
                </div>
                <div className="form-group">
                  <label>Grado</label>
                  <input type="text" value={incidencia.alumno.grado} readOnly className="read-only" />
                </div>
              </div>
            </div>
          )}

          <div className="detail-section">
            <div className="form-group">
              <label htmlFor="estado">
                Actualizar Estado
              </label>
              <select
                id="estado"
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
              >
                <option value="Pendiente">Pendiente</option>
                <option value="En Proceso">En Proceso</option>
                <option value="Resuelta">Resuelta</option>
              </select>
            </div>
          </div>
          
          <div className="button-group">
            <button
              type="button"
              onClick={handleBack}
              className="back-button"
            >
              <ArrowLeft size={18} /> Volver
            </button>
            <button
              type="submit"
              className="save-button"
            >
              <Save size={18} /> Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IncidenciaDetallePage;

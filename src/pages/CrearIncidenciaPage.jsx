import React, { useState, useEffect } from 'react';
import './PageStyles.css';
import { Switch } from '@mui/material';
import { alumnosService, incidenciasService } from '../services/api';

const CrearIncidenciaPage = () => {
    const [alumnoId, setAlumnoId] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [tipo, setTipo] = useState('Leve');
    const [esPorAlumno, setEsPorAlumno] = useState(false);
    const [busquedaAlumno, setBusquedaAlumno] = useState('');
    const [mostrarListaAlumnos, setMostrarListaAlumnos] = useState(false);
    const [alumnos, setAlumnos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchAlumnos = async () => {
            try {
                const data = await alumnosService.getAll();
                setAlumnos(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAlumnos();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const incidenciaData = {
                descripcion,
                tipo,
                estado: 'Pendiente',
                alumnoId: esPorAlumno && alumnoId ? parseInt(alumnoId) : null,
                usuarioId: 1 // Hardcodeado por ahora - debería venir del login
            };

            await incidenciasService.create(incidenciaData);
            
            setSuccess('Incidencia registrada correctamente');
            setAlumnoId('');
            setDescripcion('');
            setTipo('Leve');
            setEsPorAlumno(false);
            setBusquedaAlumno('');
        } catch (err) {
            setError('Error al registrar la incidencia: ' + err.message);
        }
    };

    const filtrarAlumnos = () => {
        if (!busquedaAlumno) return alumnos;
        return alumnos.filter(alumno => 
            `${alumno.nombre} ${alumno.apellidos} (${alumno.idAlumno})`.toLowerCase().includes(busquedaAlumno.toLowerCase())
        );
    };

    const seleccionarAlumno = (id) => {
        setAlumnoId(id);
        const alumnoSeleccionado = alumnos.find(a => a.idAlumno === id);
        setBusquedaAlumno(alumnoSeleccionado ? 
            `${alumnoSeleccionado.nombre} ${alumnoSeleccionado.apellidos} (${alumnoSeleccionado.idAlumno})` : '');
        setMostrarListaAlumnos(false);
    };

    if (loading) {
        return (
            <div className="page-container">
                <div className="page-header">
                    <h1>Registrar Nueva Incidencia</h1>
                    <p>Cargando datos...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Registrar Nueva Incidencia</h1>
                <p>Completa el formulario para documentar una nueva incidencia.</p>
            </div>
            
            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">Información de la Incidencia</h3>
                </div>
                <div className="card-content">
                    {error && <p className="error-message">{error}</p>}
                    {success && <p className="success-message">{success}</p>}
                    
                    <form onSubmit={handleSubmit} className="incidence-form">
                        <div className="form-group switch-group">
                            <label htmlFor="esPorAlumno">¿La incidencia fue causada por un alumno?</label>
                            <Switch
                                id="esPorAlumno"
                                checked={esPorAlumno}
                                onChange={(e) => {
                                    setEsPorAlumno(e.target.checked);
                                    if (!e.target.checked) {
                                        setAlumnoId('');
                                        setBusquedaAlumno('');
                                    }
                                }}
                                color="primary"
                            />
                        </div>

                        {esPorAlumno && (
                            <div className="form-group">
                                <label htmlFor="busquedaAlumno">Buscar Alumno</label>
                                <input 
                                    type="text" 
                                    id="busquedaAlumno" 
                                    value={busquedaAlumno} 
                                    onChange={(e) => {
                                        setBusquedaAlumno(e.target.value);
                                        setMostrarListaAlumnos(true);
                                    }}
                                    onFocus={() => setMostrarListaAlumnos(true)}
                                    onBlur={() => setTimeout(() => setMostrarListaAlumnos(false), 200)}
                                    placeholder="Escribe para buscar alumno..."
                                />
                                {mostrarListaAlumnos && (
                                    <div className="alumnos-lista">
                                        {filtrarAlumnos().map(alumno => (
                                            <div 
                                                key={alumno.idAlumno} 
                                                className="alumno-item"
                                                onClick={() => seleccionarAlumno(alumno.idAlumno)}
                                            >
                                                {alumno.nombre} {alumno.apellidos} ({alumno.idAlumno})
                                            </div>
                                        ))}
                                        {filtrarAlumnos().length === 0 && (
                                            <div className="alumno-item no-results">
                                                No se encontraron alumnos
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="tipo">Tipo de Incidencia</label>
                            <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
                                <option value="Leve">Leve</option>
                                <option value="Moderada">Moderada</option>
                                <option value="Grave">Grave</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="descripcion">Descripción Detallada</label>
                            <textarea 
                                id="descripcion" 
                                rows="5" 
                                value={descripcion} 
                                onChange={(e) => setDescripcion(e.target.value)} 
                                placeholder="Describe detalladamente lo ocurrido..." 
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="submit-button">Registrar Incidencia</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CrearIncidenciaPage;
import React, { useState } from 'react';
import './PageStyles.css';
import { Switch } from '@mui/material';

const CrearIncidenciaPage = () => {
    const [alumnoId, setAlumnoId] = useState('');
    const [esCulpable, setEsCulpable] = useState(false);
    const [descripcion, setDescripcion] = useState('');
    const [tipo, setTipo] = useState('Leve');
    const [esPorAlumno, setEsPorAlumno] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(`Incidencia creada:\nAlumno ID: ${alumnoId}\n¿Culpable?: ${esCulpable}\nTipo: ${tipo}\nDescripción: ${descripcion}`);
        setAlumnoId('');
        setEsCulpable(false);
        setDescripcion('');
        setTipo('Leve');
        setEsPorAlumno(false);
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Registrar Nueva Incidencia</h1>
                <p>Completa el formulario para documentar una nueva incidencia.</p>
            </div>
            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <div className="form-group switch-group">
                        <label htmlFor="esPorAlumno">¿La incidencia fue causada por un alumno?</label>
                        <Switch
                            id="esPorAlumno"
                            checked={esPorAlumno}
                            onChange={(e) => setEsPorAlumno(e.target.checked)}
                            color="primary"
                        />
                    </div>

                    {esPorAlumno && (
                        <>
                            <div className="form-group">
                                <label htmlFor="alumnoId">ID del Alumno</label>
                                <input 
                                    type="text" 
                                    id="alumnoId" 
                                    value={alumnoId} 
                                    onChange={(e) => setAlumnoId(e.target.value)} 
                                    placeholder="Ej: ALU001"
                                    required
                                />
                            </div>
                            <div className="form-group checkbox-group">
                                <input 
                                    type="checkbox" 
                                    id="esCulpable" 
                                    checked={esCulpable} 
                                    onChange={(e) => setEsCulpable(e.target.checked)}
                                />
                                <label htmlFor="esCulpable">¿El alumno es responsable directo?</label>
                            </div>
                        </>
                    )}

                    <div className="form-group">
                        <label htmlFor="tipo">Tipo de Incidencia</label>
                        <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
                            <option value="Leve">Leve</option>
                            <option value="Moderada">Moderada</option>
                            <option value="Grave">Grave</option>
                            {!esPorAlumno && <option value="Otro">Otro (sin culpa de alumno)</option>}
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
    );
};

export default CrearIncidenciaPage;
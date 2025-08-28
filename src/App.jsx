import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import AlumnosPage from './pages/AlumnosPage';
import CrearIncidenciaPage from './pages/CrearIncidenciaPage';
import GestionarIncidenciasPage from './pages/GestionarIncidenciasPage';
import DetalleIncidenciaPage from './pages/DetalleIncidenciaPage';
import ListaIncidenciasPage from './pages/ListaIncidenciasPage';

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route element={<DashboardLayout />}>
          <Route path="/alumnos" element={<AlumnosPage />} />
          <Route path="/crear-incidencia" element={<CrearIncidenciaPage />} />
          <Route path="/gestionar-incidencias" element={<GestionarIncidenciasPage />} />
          <Route path="/detalle-incidencia" element={<DetalleIncidenciaPage />} />
          <Route path="/lista-incidencias" element={<ListaIncidenciasPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Users, FilePlus, FileCog, LogOut, List } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isExpanded, onToggle }) => {
  const navigate = useNavigate();
  const userType = localStorage.getItem('userType');

  const handleLogout = () => {
    document.body.style.opacity = 0;
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
      localStorage.removeItem('userType');
      navigate('/');
    }, 500);
  };

  return (
    <aside
      className={`sidebar ${isExpanded ? 'expanded' : ''}`}
      onMouseEnter={() => onToggle(true)}
      onMouseLeave={() => onToggle(false)}
    >
      <div className="sidebar-header">
        <div className="logo-icon">🏫</div>
        <span className="logo-text">I.E. J.B.G.</span>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/alumnos" className="nav-item">
          <Users size={22} />
          <span className="nav-text">Alumnos</span>
        </NavLink>
        <NavLink to="/crear-incidencia" className="nav-item">
          <FilePlus size={22} />
          <span className="nav-text">Nueva Incidencia</span>
        </NavLink>
        <NavLink to="/lista-incidencias" className="nav-item">
          <List size={22} />
          <span className="nav-text">Todas las Incidencias</span>
        </NavLink>
        {userType === 'admin' && (
          <NavLink to="/gestionar-incidencias" className="nav-item">
            <FileCog size={22} />
            <span className="nav-text">Gestionar</span>
          </NavLink>
        )}
      </nav>
      <div className="sidebar-footer">
        <button onClick={handleLogout} className="nav-item logout-button">
          <LogOut size={22} />
          <span className="nav-text">Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
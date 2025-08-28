import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loginType, setLoginType] = useState('profesor');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    let isValid = false;
    let userType = '';
    
    if (loginType === 'profesor') {
      if (username === 'profesor' && password === '123456') {
        isValid = true;
        userType = 'profesor';
      }
    } else {
      if (username === 'admin' && password === '123456') {
        isValid = true;
        userType = 'admin';
      }
    }

    if (isValid) {
      setError('');
      localStorage.setItem('userType', userType);
      document.querySelector('.login-container').classList.add('fade-out-contract');
      setTimeout(() => {
        navigate('/alumnos');
      }, 500);
    } else {
      setError('Credenciales incorrectas. Inténtalo de nuevo.');
      const form = document.querySelector('.login-form');
      form.classList.add('shake');
      setTimeout(() => form.classList.remove('shake'), 500);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="logo-icon-login">🏫</div>
        <h1 className="login-title">I.E. Jorge Basadre Grohmann</h1>
        <p className="login-subtitle">Sistema de Gestión de Incidencias</p>
        
        <div className="login-type-selector">
          <button 
            className={loginType === 'profesor' ? 'active' : ''}
            onClick={() => setLoginType('profesor')}
          >
            Profesor
          </button>
          <button 
            className={loginType === 'admin' ? 'active' : ''}
            onClick={() => setLoginType('admin')}
          >
            Administrador
          </button>
        </div>
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label htmlFor="username">Usuario</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={loginType === 'profesor' ? 'profesor' : 'admin'}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="login-button">
            Ingresar
          </button>
        </form>
        
        <p className="login-hint">
          {loginType === 'profesor' 
            ? 'Acceso para registro de incidencias' 
            : 'Acceso completo al sistema de gestión'}
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
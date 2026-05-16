import React, { useContext } from 'react';
import { StateContext } from '../context/StateContext.jsx';

const Header = () => {
  const { state, dispatch } = useContext(StateContext);

  return (
    <header className="header">
      <div className="logo-container">
        <span className="logo-icon">📦</span>
        <h1 className="app-title">ShelfLife Manager</h1>
      </div>
      <nav className="nav-menu">
        <button
          onClick={() => dispatch({ type: 'SET_VIEW', payload: 'dashboard' })}
          className={`nav-button ${state.currentView === 'dashboard' ? 'active' : ''}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => dispatch({ type: 'SET_VIEW', payload: 'products' })}
          className={`nav-button ${state.currentView === 'products' ? 'active' : ''}`}
        >
          Products
        </button>
        <button
          onClick={() => dispatch({ type: 'SET_VIEW', payload: 'alerts' })}
          className={`nav-button ${state.currentView === 'alerts' ? 'active' : ''}`}
        >
          Alerts
        </button>
      </nav>
    </header>
  );
};

export default Header;

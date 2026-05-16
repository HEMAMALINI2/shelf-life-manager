import React, { useContext, useEffect } from 'react';
import { StateContext } from './context/StateContext.jsx';
import Header from './components/Header.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Products from './pages/Products.jsx';
import Alerts from './pages/Alerts.jsx';

const App = () => {
  const { state, fetchData } = useContext(StateContext);

  // Fetch initial data from the backend when the app loads
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // A simple router to render the correct page
  const renderPage = () => {
    switch (state.currentView) {
      case 'products':
        return <Products />;
      case 'alerts':
        return <Alerts />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        {state.loading && <div className="loading-message">Loading...</div>}
        {state.error && <div className="error-message">Error: {state.error}</div>}
        {!state.loading && !state.error && renderPage()}
      </main>
    </div>
  );
};

export default App;

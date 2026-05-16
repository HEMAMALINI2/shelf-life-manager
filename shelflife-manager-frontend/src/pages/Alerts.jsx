import React, { useContext } from 'react';
import { StateContext } from '../context/StateContext.jsx';

const Alerts = () => {
  const { state } = useContext(StateContext);

  return (
    <div className="content-container">
      <h2 className="content-title">Alerts</h2>
      <div className="alerts-list">
        {state.alerts.length > 0 ? (
          state.alerts.map(alert => (
            <div key={alert.id} className="alert-item">
              🔔 {alert.message}
            </div>
          ))
        ) : (
          <div className="no-data-message">No new alerts. You're all caught up!</div>
        )}
      </div>
    </div>
  );
};

export default Alerts;

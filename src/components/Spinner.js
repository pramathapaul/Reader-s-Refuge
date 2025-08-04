import React from 'react';
import { Spinner as BootstrapSpinner } from 'react-bootstrap';

function Spinner() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '20vh' }}>
      <BootstrapSpinner animation="border" variant="primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </BootstrapSpinner>
    </div>
  );
}

export default Spinner;

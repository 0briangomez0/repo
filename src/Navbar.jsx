import React from 'react';
import Button from '@mui/material/Button';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light mb-3">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">Proyecto Final</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
          aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><a className="nav-link active" href="#html">HTML</a></li>
            <li className="nav-item"><a className="nav-link" href="#css">CSS</a></li>
            <li className="nav-item"><a className="nav-link" href="#react">React</a></li>
          </ul>
          <div className="d-flex">
            <Button variant="contained" size="small">Contacto</Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

import React from 'react';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a className="wordmark" href="#inicio">Mi Terraria</a>
        <nav aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#equipo">Equipo</a>
          <a href="#clases">Clases</a>
          <a href="#progreso">Progreso</a>
        </nav>
      </div>
    </header>
  );
}
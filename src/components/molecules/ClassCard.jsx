import React from 'react';

export default function ClassCard({ name, armor, slug }) {
  return (
    <a className="class-card" href={`#armadura/${slug}`} aria-label={`Ver armadura ${armor} de ${name}`}>
      <h3>{name}</h3>
      <p className="class-armor">Armadura: <span>{armor}</span></p>
    </a>
  );
}
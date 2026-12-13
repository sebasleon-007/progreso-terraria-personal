import React from 'react';

export default function EquipmentCard({ label, value }) {
  return (
    <article className="equipment-card">
      <h3>{label}</h3>
      <p className={value === "Pendiente" ? "is-pending" : ""}>{value}</p>
    </article>
  );
}
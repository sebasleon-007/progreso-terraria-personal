import React from 'react';

export default function EquipmentCard({ label, value, items }) {
  return (
    <article className="equipment-card">
      <h3>{label}</h3>
      {items ? (
        <div className="accessory-name-list">
          {items.map((item) => (
            <a className="accessory-name" href={item.wikiUrl} key={item.name} target="_blank" rel="noreferrer">
              {item.name}
            </a>
          ))}
        </div>
      ) : (
        <p className={value === "Pendiente" ? "is-pending" : ""}>{value}</p>
      )}
    </article>
  );
}
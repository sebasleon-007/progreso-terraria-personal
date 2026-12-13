import React from 'react';

export default function EquipmentCard({ label, value, groups }) {
  return (
    <article className="equipment-card">
      <h3>{label}</h3>
      {groups ? groups.map((group) => (
        <section className="equipment-accessory-group" key={group.title}>
          <h4>{group.title}</h4>
          <div className="accessory-name-list">
            {group.items.map((item) => (
              <a className="accessory-name" href={item.wikiUrl} key={item.name} target="_blank" rel="noreferrer">
                {item.name}
              </a>
            ))}
          </div>
        </section>
      )) : (
        <p className={value === "Pendiente" ? "is-pending" : ""}>{value}</p>
      )}
    </article>
  );
}
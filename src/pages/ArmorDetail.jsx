import React from "react";
import Navbar from "../components/organisms/Navbar.jsx";
import Footer from "../components/organisms/Footer.jsx";

export default function ArmorDetail({ armor }) {
  return (
    <>
      <Navbar />
      <main className="container armor-detail">
        <a className="back-link" href="#clases">&larr; Volver a clases</a>
        <p className="detail-label">{armor.name}</p>
        <h1>Armadura {armor.armor}</h1>
        <figure className="armor-image-card">
          <img src={armor.image} alt={`Sprite de la armadura ${armor.armor}`} />
          <figcaption>Sprite de Terraria</figcaption>
        </figure>
        {armor.weaponGroups && (
          <section className="weapon-section" aria-labelledby="weapon-title">
            <header className="weapon-heading">
              <h2 id="weapon-title">Armas recomendadas · Endgame</h2>
            </header>
            <div className="weapon-groups">
              {armor.weaponGroups.map((group) => (
                <section className="weapon-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="accessory-name-list">
                    {group.items.map((item) => (
                      <a className="accessory-name" href={item.wikiUrl} key={item.name} target="_blank" rel="noreferrer">
                        {item.name}
                      </a>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>
        )}
        {armor.accessoryGroups && (
          <section className="accessory-section" aria-labelledby="accessory-title">
            <header className="accessory-heading">
              <h2 id="accessory-title">Accesorios recomendados · Endgame</h2>
            </header>
            <div className="accessory-groups">
              {armor.accessoryGroups.map((group) => (
                <section className="accessory-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="accessory-name-list">
                    {group.items.map((item) => (
                      <a className="accessory-name" href={item.wikiUrl} key={item.name} target="_blank" rel="noreferrer">
                        {item.name}
                      </a>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
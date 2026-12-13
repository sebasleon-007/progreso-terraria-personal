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
      </main>
      <Footer />
    </>
  );
}
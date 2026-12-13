import React from 'react';
import Navbar from "../components/organisms/Navbar.jsx";
import Footer from "../components/organisms/Footer.jsx";
import SectionHeading from "../components/atoms/SectionHeading.jsx";
import EquipmentCard from "../components/molecules/EquipmentCard.jsx";
import ClassCard from "../components/molecules/ClassCard.jsx";
import { character } from "../data/character.js";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="container">
        <section className="intro" id="inicio">
          <h1>Mi personaje</h1>
        </section>
        <section className="section" id="equipo">
          <SectionHeading title="Equipo" />
          <div className="equipment-grid">
            {character.equipment.map((item) => <EquipmentCard key={item.label} {...item} />)}
          </div>
        </section>
        <section className="section" id="clases">
          <SectionHeading title="Clases" />
          <div className="class-grid">
            {character.classes.map((item) => <ClassCard key={item.name} {...item} />)}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
import React, { useEffect, useState } from "react";
import Home from "./pages/Home.jsx";
import ArmorDetail from "./pages/ArmorDetail.jsx";
import ProgressPage from "./pages/ProgressPage.jsx";
import { character } from "./data/character.js";
import { craftProjects } from "./data/progress.js";
import "./styles/global.css";

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const updateRoute = () => setHash(window.location.hash);
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  const projectSlug = hash.match(/^#objeto\/(.+)$/)?.[1];
  const project = craftProjects.find((item) => item.id === projectSlug);
  if (hash === "#progreso" || project) return <ProgressPage project={project} />;

  const armorSlug = hash.match(/^#armadura\/(.+)$/)?.[1];
  const armor = character.classes.find((item) => item.slug === armorSlug);

  return armor ? <ArmorDetail armor={armor} /> : <Home />;
}
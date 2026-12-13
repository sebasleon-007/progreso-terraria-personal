import React, { useEffect, useState } from "react";
import Navbar from "../components/organisms/Navbar.jsx";
import Footer from "../components/organisms/Footer.jsx";
import SectionHeading from "../components/atoms/SectionHeading.jsx";
import { bossGroups, craftProjects } from "../data/progress.js";

const STORAGE_KEY = "terraria-character-progress-v1";

function CheckItem({ id, item, checked, onChange, optional = false, tree = false, boss = false }) {
  const control = (
    <label className={`check-item${checked ? " is-checked" : ""}${tree ? " tree-item" : ""}`}>
      <input type="checkbox" checked={Boolean(checked)} onChange={() => onChange(id)} />
      {item.image && <img className={`item-sprite${boss ? " boss-sprite" : ""}`} src={item.image} alt="" loading="lazy" />}
      {item.images?.map((image) => <img className="item-sprite boss-sprite" key={image} src={image} alt="" loading="lazy" />)}
      <span>{item.name}</span>
      {optional && <small>Opcional</small>}
    </label>
  );

  if (!tree || !item.info) return control;

  return (
    <div className="tree-item-wrap">
      {control}
      <details className="item-hint">
        <summary>¿Dónde se consigue?</summary>
        <p>{item.info}</p>
      </details>
    </div>
  );
}

function ProgressBar({ done, total }) {
  const percentage = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="progress-summary">
      <div className="progress-track" role="progressbar" aria-label="Progreso" aria-valuenow={done} aria-valuemin={0} aria-valuemax={total}>
        <span style={{ width: `${percentage}%` }} />
      </div>
      <span>{done}/{total}</span>
    </div>
  );
}

function getNodeUnits(node, projectId) {
  if (node.type === "item") {
    return [{ id: `craft-${projectId}-${node.progressId ?? node.id}` }];
  }
  if (node.type === "choice") {
    return [{
      id: `craft-${projectId}-${node.id}`,
      choiceIds: node.options.map((option) => `craft-${projectId}-${node.id}-${option.id}`),
    }];
  }
  return [
    { id: `craft-${projectId}-${node.progressId ?? node.id}` },
    ...node.ingredients.flatMap((ingredient) => getNodeUnits(ingredient, projectId)),
  ];
}

function getProjectUnits(project) {
  return project.ingredients.flatMap((ingredient) => getNodeUnits(ingredient, project.id));
}

function RecipeBranch({ node, projectId, checked, toggle, chooseAlternative }) {
  if (node.type === "item") {
    const id = `craft-${projectId}-${node.progressId ?? node.id}`;
    return (
      <div className="recipe-branch">
        <CheckItem id={id} item={node} checked={checked[id]} onChange={toggle} tree />
      </div>
    );
  }

  if (node.type === "choice") {
    return (
      <div className="recipe-branch recipe-choice-branch">
        <div className="recipe-choice">
          <strong>{node.name}</strong>
          <div className="recipe-children recipe-choice-options">
            {node.options.map((option) => {
              const id = `craft-${projectId}-${node.id}-${option.id}`;
              return (
                <div className="recipe-branch" key={option.id}>
                  <CheckItem
                    id={id}
                    item={option}
                    checked={checked[id]}
                    onChange={() => chooseAlternative(node, projectId, id)}
                    tree
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const id = `craft-${projectId}-${node.progressId ?? node.id}`;
  const isChecked = Boolean(checked[id]);
  return (
    <div className="recipe-branch recipe-recipe-branch">
      <div className="recipe-node">
        <label className={`recipe-node-card${isChecked ? " is-checked" : ""}`}>
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => toggle(id)}
            aria-label={`Marcar ${node.name}`}
          />
          <img src={node.image} alt="" loading="lazy" />
          <span>{node.name}</span>
        </label>
        <details className="recipe-hint">
          <summary>¿Cómo se hace?</summary>
          <p>{node.info}</p>
        </details>
        {node.ingredients.length > 0 && <p className="recipe-relation-label">Se fabrica con:</p>}
        <div className="recipe-children">
          {node.ingredients.map((ingredient) => (
            <RecipeBranch
              key={ingredient.id}
              node={ingredient}
              projectId={projectId}
              checked={checked}
              toggle={toggle}
              chooseAlternative={chooseAlternative}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProgressPage({ project: selectedProject = null }) {
  const [checked, setChecked] = useState(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const toggle = (id) => setChecked((current) => ({ ...current, [id]: !current[id] }));
  const chooseAlternative = (choice, projectId, chosenId) => {
    const choiceIds = choice.options.map((option) => `craft-${projectId}-${choice.id}-${option.id}`);
    setChecked((current) => ({
      ...current,
      ...Object.fromEntries(choiceIds.map((id) => [id, id === chosenId && !current[id]])),
    }));
  };
  const allBosses = bossGroups.flatMap((group) => group.bosses);
  const completedBosses = allBosses.filter((boss) => checked[`boss-${boss.id}`]).length;
  const projectUnits = selectedProject ? getProjectUnits(selectedProject) : [];
  const projectDone = projectUnits.filter((unit) =>
    unit.choiceIds ? unit.choiceIds.some((id) => checked[id]) : checked[unit.id],
  ).length;

  return (
    <>
      <Navbar />
      <main className={`container progress-page${selectedProject ? " craft-detail-page" : ""}`}>
        <header className="progress-intro">
          {selectedProject ? (
            <>
              <p>Mapa de materiales</p>
              <h1 id="craft-title">{selectedProject.name}</h1>
            </>
          ) : <h1>Progreso</h1>}
        </header>

        {selectedProject ? (
          <section className="progress-section" aria-labelledby="craft-title">
            <a className="back-link" href="#progreso">&larr; Volver a Progreso</a>
            <article className="progress-card craft-detail-card">
              <div className="progress-card-heading">
                <h2 className="craft-title"><img src={selectedProject.image} alt="" />{selectedProject.name}</h2>
                <ProgressBar done={projectDone} total={projectUnits.length} />
              </div>
              <div className="recipe-map" role="group" aria-label={`Receta de ${selectedProject.name}`}>
                <div className="recipe-root-node">
                  <img src={selectedProject.image} alt="" />
                  <strong>{selectedProject.name}</strong>
                  <details className="recipe-hint">
                    <summary>¿Cómo se hace?</summary>
                    <p>{selectedProject.info}</p>
                  </details>
                </div>
                <p className="recipe-relation-label recipe-root-relation">Para fabricarlo necesitas:</p>
                <div className="recipe-children recipe-root-children">
                  {selectedProject.ingredients.map((ingredient) => (
                    <RecipeBranch
                      key={ingredient.id}
                      node={ingredient}
                      projectId={selectedProject.id}
                      checked={checked}
                      toggle={toggle}
                      chooseAlternative={chooseAlternative}
                    />
                  ))}
                </div>
              </div>
            </article>
          </section>
        ) : (
          <section className="progress-section" aria-labelledby="craft-title">
            <SectionHeading title="Objetos por fabricar" />
            <div className="craft-grid">
              {craftProjects.map((project) => {
                const units = getProjectUnits(project);
                const done = units.filter((unit) => unit.choiceIds ? unit.choiceIds.some((id) => checked[id]) : checked[unit.id]).length;
                return (
                  <article className="progress-card craft-project-card" key={project.id}>
                    <a className="craft-project-link" href={`#objeto/${project.id}`}>
                      <img className="craft-project-image" src={project.image} alt="" />
                      <div className="craft-project-info">
                        <h2>{project.name}</h2>
                        <p>Ver mapa y materiales</p>
                      </div>
                      <ProgressBar done={done} total={units.length} />
                    </a>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {!selectedProject && (
          <section className="progress-section" aria-labelledby="boss-title">
            <SectionHeading title="Progreso de jefes" />
            <ProgressBar done={completedBosses} total={allBosses.length} />
            <div className="boss-grid">
              {bossGroups.map((group) => (
                <article className="progress-card" key={group.name}>
                  <h2>{group.name}</h2>
                  <div className="check-list">
                    {group.bosses.map((boss) => {
                      const id = `boss-${boss.id}`;
                      return <CheckItem key={id} id={id} item={boss} checked={checked[id]} onChange={toggle} optional={boss.optional} boss />;
                    })}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
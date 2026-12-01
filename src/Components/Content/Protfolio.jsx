import { useEffect, useMemo, useState } from "react";
import "./CSS/protfolio.css";
import ProtfolioCard from "./ProtfolioCard";

const hasTag = (proj, tag) =>
  Array.isArray(proj.filterTags) && proj.filterTags.includes(tag);

const Protfolio = () => {
  const [project, setProject] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/data.json", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load projects (${res.status})`);
        return res.json();
      })
      .then((data) => setProject(Array.isArray(data) ? data : []))
      .catch(() => setProject([]));
  }, []);

  const orderedProjects = useMemo(() => {
    return [...project].sort((a, b) => {
      const aClient = hasTag(a, "client");
      const bClient = hasTag(b, "client");
      if (aClient !== bClient) return aClient ? -1 : 1;
      return (a.id ?? 0) - (b.id ?? 0);
    });
  }, [project]);

  const filteredProjects =
    filter === "all"
      ? orderedProjects
      : orderedProjects.filter(
          (proj) =>
            hasTag(proj, filter) ||
            proj.categories?.toLowerCase().includes(filter.toLowerCase()),
        );

  const filters = [
    { id: "all", label: "All" },
    { id: "client", label: "Client" },
    { id: "web", label: "Web" },
    { id: "react", label: "React" },
    { id: "javascript", label: "JavaScript" },
  ];

  return (
    <section className="missions scroll-reveal" id="portfolio" aria-label="Mission Select">
      <div className="missions__inner">
        <header className="missions__header">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">04</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>Mission Select</span>
          </p>
          <h2 className="section-title">Mission Select</h2>
          <p className="section-lead">Select a project to explore.</p>
        </header>

        <div className="missions__filters" role="tablist" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={`missions__filter ${filter === item.id ? "is-active" : ""}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="missions__grid">
          {filteredProjects.map((proj, index) => (
            <ProtfolioCard key={proj.id} proj={proj} index={index} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="missions__empty">No missions found in this category.</p>
        )}
      </div>
    </section>
  );
};

export default Protfolio;

import { useEffect, useMemo, useState } from "react";
import "./CSS/protfolio.css";
import ProtfolioCard from "./ProtfolioCard";

const hasTag = (proj, tag) =>
  Array.isArray(proj.filterTags) && proj.filterTags.includes(tag);

const isClient = (proj) => hasTag(proj, "client");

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
      const aClient = isClient(a);
      const bClient = isClient(b);
      if (aClient !== bClient) return aClient ? -1 : 1;
      return (b.id ?? 0) - (a.id ?? 0);
    });
  }, [project]);

  const counts = useMemo(
    () => ({
      all: orderedProjects.length,
      client: orderedProjects.filter(isClient).length,
      personal: orderedProjects.filter((p) => !isClient(p)).length,
    }),
    [orderedProjects],
  );

  const filteredProjects = useMemo(() => {
    if (filter === "client") return orderedProjects.filter(isClient);
    if (filter === "personal") return orderedProjects.filter((p) => !isClient(p));
    return orderedProjects;
  }, [orderedProjects, filter]);

  const filters = [
    { id: "all", label: "All missions" },
    { id: "client", label: "Client" },
    { id: "personal", label: "Personal" },
  ];

  const onFilterKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const idx = filters.findIndex((f) => f.id === filter);
    const next =
      event.key === "ArrowRight"
        ? (idx + 1) % filters.length
        : (idx - 1 + filters.length) % filters.length;
    setFilter(filters[next].id);
    document.getElementById(`mission-filter-${filters[next].id}`)?.focus();
  };

  return (
    <section className="missions scroll-reveal" id="portfolio" aria-label="Mission Select">
      <div className="missions__inner">
        <header className="missions__header">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">05</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>Mission Select</span>
          </p>
          <h2 className="section-title">Mission Select</h2>
          <p className="section-lead">
            Client deliveries first — then the builds that sharpened the craft.
          </p>
        </header>

        <div
          className="missions__switch"
          role="tablist"
          aria-label="Filter missions"
          onKeyDown={onFilterKeyDown}
        >
          {filters.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                id={`mission-filter-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className={`missions__seg ${selected ? "is-active" : ""}`}
                onClick={() => setFilter(item.id)}
              >
                <span className="missions__seg-label">{item.label}</span>
                <span className="missions__seg-count">
                  {String(counts[item.id] ?? 0).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <div className="missions__grid" key={filter}>
          {filteredProjects.map((proj, index) => (
            <ProtfolioCard
              key={proj.id}
              proj={proj}
              index={index}
              featured={isClient(proj) && filter !== "personal"}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="missions__empty">No missions in this path yet.</p>
        )}
      </div>
    </section>
  );
};

export default Protfolio;

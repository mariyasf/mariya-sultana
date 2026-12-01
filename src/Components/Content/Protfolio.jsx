import { useEffect, useMemo, useState } from "react";
import "./CSS/protfolio.css";
import ProtfolioCard from "./ProtfolioCard";

const hasTag = (proj, tag) =>
  Array.isArray(proj.filterTags) && proj.filterTags.includes(tag);

const isClient = (proj) => hasTag(proj, "client");

const rank = (proj) => {
  if (isClient(proj)) return 300;
  if (hasTag(proj, "react")) return 200;
  if (hasTag(proj, "javascript")) return 100;
  return 0;
};

const INITIAL_VISIBLE = 8;

const Protfolio = () => {
  const [project, setProject] = useState([]);
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    fetch("/data.json", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load projects (${res.status})`);
        return res.json();
      })
      .then((data) => setProject(Array.isArray(data) ? data : []))
      .catch(() => setProject([]));
  }, []);

  useEffect(() => {
    setExpanded(false);
  }, [filter]);

  const orderedProjects = useMemo(() => {
    return [...project].sort((a, b) => {
      const diff = rank(b) - rank(a);
      if (diff !== 0) return diff;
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

  const visibleProjects =
    expanded || filteredProjects.length <= INITIAL_VISIBLE
      ? filteredProjects
      : filteredProjects.slice(0, INITIAL_VISIBLE);

  const hiddenCount = Math.max(0, filteredProjects.length - visibleProjects.length);

  const filters = [
    { id: "all", label: "All" },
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
    <section className="missions section-photo" id="portfolio" aria-label="Mission Select">
      <div className="section-photo__stage" aria-hidden="true">
        <div className="section-photo__banner" />
        <div className="section-photo__veil" />
      </div>
      <div className="missions__inner section-photo__content scroll-reveal">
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

        <div className="missions__grid" key={`${filter}-${expanded}`}>
          {visibleProjects.map((proj, index) => (
            <ProtfolioCard
              key={proj.id}
              proj={proj}
              index={index}
              featured={isClient(proj) && filter !== "personal"}
            />
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="missions__more">
            <button type="button" className="missions__more-btn" onClick={() => setExpanded(true)}>
              Show {hiddenCount} more mission{hiddenCount > 1 ? "s" : ""}
            </button>
          </div>
        )}

        {expanded && filteredProjects.length > INITIAL_VISIBLE && (
          <div className="missions__more">
            <button type="button" className="missions__more-btn" onClick={() => setExpanded(false)}>
              Show fewer
            </button>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <p className="missions__empty">No missions in this path yet.</p>
        )}
      </div>
    </section>
  );
};

export default Protfolio;

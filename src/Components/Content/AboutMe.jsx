import { useState } from "react";
import "./CSS/AboutMe.css";

const focusAreas = [
  {
    id: "saas",
    title: "SaaS delivery",
    note: "Multi-tenant products from API design to production — customer apps, admin panels, and the release path between them.",
    tags: ["Multi-tenant", "E-commerce", "Ship"],
  },
  {
    id: "backend",
    title: "Backend systems",
    note: "NestJS, GraphQL, REST APIs, and MySQL tuned for real traffic — architecture that stays fast as the product grows.",
    tags: ["NestJS", "GraphQL", "MySQL"],
  },
  {
    id: "leadership",
    title: "Team leadership",
    note: "Guiding engineers, unblocking delivery, and keeping releases on track without slowing the craft down.",
    tags: ["Mentoring", "Delivery", "Reviews"],
  },
  {
    id: "solving",
    title: "Problem solving",
    note: "Competitive programming habits applied to real systems — break the problem down, pick the right tool, ship what runs.",
    tags: ["CP", "Debugging", "Clarity"],
  },
  {
    id: "teaching",
    title: "Teaching",
    note: "CSE courses, programming labs, and competitive programming mentorship — turning hard concepts into usable skill.",
    tags: ["CSE", "Labs", "Bootcamp"],
  },
];

const AboutMe = () => {
  const [activeFocus, setActiveFocus] = useState(0);
  const current = focusAreas[activeFocus];

  const onFocusKeyDown = (event) => {
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const backward = event.key === "ArrowUp" || event.key === "ArrowLeft";
    if (!forward && !backward && event.key !== "Home" && event.key !== "End") return;

    event.preventDefault();
    let next = activeFocus;
    if (forward) next = (activeFocus + 1) % focusAreas.length;
    if (backward) next = (activeFocus - 1 + focusAreas.length) % focusAreas.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = focusAreas.length - 1;
    setActiveFocus(next);
    document.getElementById(`focus-tab-${next}`)?.focus();
  };

  return (
    <section
      className="about-me section-photo"
      id="about-me"
      aria-label="Built to ship, not just to demo"
    >
      <div className="section-photo__stage" aria-hidden="true">
        <div className="section-photo__banner" />
        <div className="section-photo__veil" />
      </div>
      <div className="about-me__wrap section-photo__content">
        <header className="about-me__header scroll-reveal">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">02</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>About</span>
          </p>
          <h2 className="section-title about-me__title">
            Built to ship, not just to demo.
          </h2>
        </header>

        <div className="about-me__inner">
          <aside className="about-me__visual">
            <figure className="about-frame">
              <div className="about-frame__glow" aria-hidden="true" />
              <div className="about-frame__shell">
                <div className="about-frame__media">
                  <img
                    src="/images/profile.png"
                    alt="Mariya Sultana"
                    className="about-frame__img"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextElementSibling?.classList.add("show");
                    }}
                  />
                  <div className="about-frame__fallback">
                    <span>M</span>
                  </div>
                  <div className="about-frame__shade" aria-hidden="true" />
                  <span className="about-frame__corner about-frame__corner--tl" aria-hidden="true" />
                  <span className="about-frame__corner about-frame__corner--tr" aria-hidden="true" />
                  <span className="about-frame__corner about-frame__corner--bl" aria-hidden="true" />
                  <span className="about-frame__corner about-frame__corner--br" aria-hidden="true" />
                </div>
              </div>
              <figcaption className="about-frame__caption">
                <span className="about-frame__caption-name">Mariya Sultana</span>
                <span className="about-frame__caption-role">
                  Team Lead · Software Engineer
                </span>
              </figcaption>
            </figure>
          </aside>

          <div className="about-me__content scroll-reveal">
            <p className="about-me__kicker">mPair Technologies Ltd.</p>

            <p className="about-me__statement">
              From the first API sketch to production deploy — I own the path that turns product
              ideas into systems teams can rely on.
            </p>

            <div className="about-me__copy">
              <p>
                At mPair I lead delivery on multi-tenant SaaS and ecommerce — shaping backend
                architecture, GraphQL &amp; REST APIs, and MySQL performance while keeping React
                frontends, AI features, and release pipelines moving together.
              </p>
              <p>
                Outside product work, I teach CSE-2430 (Competitive Programming) and CSE-1221
                (Computer Programming II) as Adjunct Faculty, and previously mentored programming
                labs and the IIUC female competitive programming boot-camp.
              </p>
            </div>

            <div className="about-focus">
              <p className="about-focus__label">
                <span className="about-focus__rule" aria-hidden="true" />
                Where I focus
              </p>

              <div className="about-focus__tabs">
                <div
                  className="about-focus__tablist"
                  role="tablist"
                  aria-label="Focus areas"
                  onKeyDown={onFocusKeyDown}
                >
                  {focusAreas.map((item, i) => {
                    const selected = i === activeFocus;
                    return (
                      <button
                        key={item.id}
                        id={`focus-tab-${i}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls={`focus-panel-${i}`}
                        tabIndex={selected ? 0 : -1}
                        className={`about-focus__tab ${selected ? "is-active" : ""}`}
                        onClick={() => setActiveFocus(i)}
                      >
                        <span className="about-focus__num">0{i + 1}</span>
                        <span className="about-focus__tab-label">{item.title}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  id={`focus-panel-${activeFocus}`}
                  role="tabpanel"
                  aria-labelledby={`focus-tab-${activeFocus}`}
                  className="about-focus__panel"
                >
                  <p className="about-focus__panel-kicker">Focus 0{activeFocus + 1}</p>
                  <h3 className="about-focus__title">{current.title}</h3>
                  <p className="about-focus__note">{current.note}</p>
                  <ul className="about-focus__tags">
                    {current.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

import "./CSS/AboutMe.css";

const focusAreas = [
  {
    title: "SaaS delivery",
    note: "Multi-tenant products from API design to production",
  },
  {
    title: "Backend systems",
    note: "NestJS, GraphQL, REST APIs, and MySQL performance",
  },
  {
    title: "Team leadership",
    note: "Guiding engineers and keeping releases on track",
  },
  {
    title: "Problem solving",
    note: "Competitive programming habits applied to real systems",
  },
  {
    title: "Teaching",
    note: "CSE courses, labs, and competitive programming mentorship",
  },
];

const AboutMe = () => {
  return (
    <section
      className="about-me ambient-stage"
      id="about-me"
      aria-label="Built to ship, not just to demo"
    >
      <div className="about-me__wrap">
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
              <ul className="about-focus__list">
                {focusAreas.map((item, i) => (
                  <li key={item.title} className="about-focus__item">
                    <span className="about-focus__num">0{i + 1}</span>
                    <div className="about-focus__body">
                      <span className="about-focus__title">{item.title}</span>
                      <span className="about-focus__note">{item.note}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

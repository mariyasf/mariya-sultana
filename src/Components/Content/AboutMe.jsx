import "./CSS/AboutMe.css";

const highlights = [
  "Full-stack SaaS engineering",
  "Backend architecture & APIs",
  "Team leadership & mentoring",
  "Competitive programming",
  "Teaching & faculty work",
];

const AboutMe = () => {
  return (
    <section className="about-me" id="about-me" aria-label="Built to ship, not just to demo">
      <div className="about-me__wrap">
        <header className="about-me__header scroll-reveal">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">02</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>Character Profile / 001</span>
          </p>
          <h2 className="section-title">Built to ship, not just to demo.</h2>
        </header>

        <div className="about-me__inner">
          <div className="about-me__visual">
            <div className="about-me__visual-sticky">
              <div className="about-frame scroll-reveal">
                <div className="about-frame__glow" aria-hidden="true" />
                <div className="about-frame__offset" aria-hidden="true" />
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
                    <span className="about-frame__corner about-frame__corner--tl" aria-hidden="true" />
                    <span className="about-frame__corner about-frame__corner--tr" aria-hidden="true" />
                    <span className="about-frame__corner about-frame__corner--bl" aria-hidden="true" />
                    <span className="about-frame__corner about-frame__corner--br" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="about-me__content scroll-reveal">
            <div className="about-me__identity">
              <div className="about-me__identity-top">
                <span className="about-me__identity-status">Active</span>
              </div>
              <p className="about-me__name">Mariya Sultana</p>
              <ul className="about-me__tags">
                <li>Team Lead</li>
                <li>Software Engineer</li>
                <li>mPair Technologies</li>
              </ul>
            </div>

            <p className="about-me__statement">
              From the first API sketch to production deploy — I own the path that turns product
              ideas into systems teams can rely on.
            </p>

            <div className="about-me__copy">
              <p>
                At mPair Technologies Ltd., I lead delivery on multi-tenant SaaS and ecommerce —
                shaping backend architecture, GraphQL &amp; REST APIs, and MySQL performance while
                keeping React frontends, AI features, and release pipelines moving together.
              </p>
              <p>
                Outside product work, I teach CSE-2430 (Competitive Programming) and CSE-1221
                (Computer Programming II) as Adjunct Faculty, and previously mentored programming
                labs and the IIUC female competitive programming boot-camp.
              </p>
            </div>

            <div className="about-highlights">
              <p className="about-highlights__label">Highlights</p>
              <ul className="about-highlights__list">
                {highlights.map((item, i) => (
                  <li key={item}>
                    <span className="about-highlights__num">0{i + 1}</span>
                    <span>{item}</span>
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

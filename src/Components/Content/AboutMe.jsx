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
    <section className="about-me scroll-reveal" id="about-me" aria-label="The engineer behind the code">
      <div className="about-me__inner">
        <div className="about-me__visual">
          <div className="about-frame">
            <div className="about-frame__offset" aria-hidden="true" />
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
              <span className="about-frame__corner about-frame__corner--bl" aria-hidden="true" />
              <span className="about-frame__corner about-frame__corner--br" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="about-me__content">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">02</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>Character Profile / 001</span>
          </p>

          <h2 className="section-title">The engineer behind the code.</h2>

          <div className="about-me__meta">
            <span className="about-me__meta-label">Profile</span>
            <p className="about-me__name">Mariya Sultana</p>
            <p className="about-me__role">Software Engineer · mPair Technologies Ltd.</p>
          </div>

          <p className="about-me__intro">
            I build end-to-end SaaS products — designing intuitive frontends, developing robust
            backends with GraphQL &amp; REST APIs, and managing servers and CI/CD for smooth
            deployment and performance.
          </p>

          <p className="about-me__text">
            I&apos;m a Software Engineer &amp; Team Lead at mPair Technology Ltd., building scalable
            multi-tenant SaaS and ecommerce solutions. I focus on backend architecture,
            high-performance APIs with Node.js, NestJS, and GraphQL, and optimized MySQL —
            while also contributing to AI features, frontend debugging, and team guidance.
          </p>

          <p className="about-me__text">
            As Adjunct Faculty, I teach CSE-2430 (Competitive Programming) and CSE-1221
            (Computer Programming II). At IIUC I&apos;ve been a Teacher&apos;s Assistant for Computer
            Programming labs and Mentor for the IIUC female competitive programming boot-camp.
          </p>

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
    </section>
  );
};

export default AboutMe;

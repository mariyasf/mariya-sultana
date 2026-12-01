import "./CSS/arsenal.css";

const primaryStack = [
  "NestJS",
  "GraphQL",
  "REST API",
  "MySQL",
  "React",
  "TypeScript",
  "Prisma",
  "Docker",
];

const categories = [
  {
    id: "programming",
    title: "Programming",
    items: ["C", "C++", "JavaScript", "TypeScript", "Python", "Node.js"],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: ["HTML5", "CSS3", "React", "Next.js", "Vite", "Tailwind CSS", "Material UI", "DaisyUI"],
  },
  {
    id: "backend",
    title: "Backend & API",
    items: ["NestJS", "Express.js", "REST API", "GraphQL", "Django", "Flask"],
  },
  {
    id: "databases",
    title: "Databases",
    items: ["MySQL", "MongoDB", "SQLite", "Firebase", "Prisma"],
  },
  {
    id: "devops",
    title: "DevOps & Server",
    items: ["Linux", "Docker", "Nginx", "Git", "GitHub Actions", "Jest", "ESLint"],
  },
  {
    id: "hosting",
    title: "Hosting",
    items: ["ExonHost KVM", "cPanel VPS", "Firebase Hosting", "Vercel"],
  },
];

const Arsenal = () => {
  return (
    <section className="skills section-photo" id="skills" aria-label="Skills">
      <div className="section-photo__stage" aria-hidden="true">
        <div className="section-photo__banner" />
        <div className="section-photo__veil" />
      </div>
      <div className="skills__inner section-photo__content scroll-reveal">
        <header className="skills__header">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">03</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>Skills</span>
          </p>
          <h2 className="section-title skills__title">Skills — tools I ship with</h2>
          <p className="section-lead">
            What I use day to day on SaaS delivery — then the fuller stack behind it.
          </p>
        </header>

        <div className="skills__primary">
          <p className="skills__label">
            <span className="skills__label-rule" aria-hidden="true" />
            Primary loadout
          </p>
          <ul className="skills__primary-list">
            {primaryStack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="skills__inventory">
          <p className="skills__label">
            <span className="skills__label-rule" aria-hidden="true" />
            Full inventory
          </p>

          <ul className="skills__matrix">
            {categories.map((cat, index) => (
              <li key={cat.id} className="skills__group">
                <div className="skills__group-head">
                  <span className="skills__group-num">0{index + 1}</span>
                  <h3 className="skills__group-title">{cat.title}</h3>
                </div>
                <p className="skills__group-items">
                  {cat.items.map((item, i) => (
                    <span key={item}>
                      {i > 0 && <span className="skills__dot" aria-hidden="true"> · </span>}
                      {item}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Arsenal;

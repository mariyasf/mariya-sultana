import "./CSS/arsenal.css";

const categories = [
  {
    title: "Programming",
    items: ["C", "C++", "JavaScript", "TypeScript", "Python", "Node.js"],
  },
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "React", "Next.js", "Vite", "Tailwind CSS", "Material UI", "DaisyUI"],
  },
  {
    title: "Backend & API",
    items: ["NestJS", "Express.js", "GraphQL", "Django", "Flask"],
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB", "SQLite", "Firebase", "Prisma"],
  },
  {
    title: "DevOps & Server",
    items: ["Linux", "Docker", "Nginx", "Git", "GitHub Actions", "Jest", "ESLint"],
  },
  {
    title: "Hosting",
    items: ["ExonHost KVM", "cPanel VPS", "Firebase Hosting", "Vercel"],
  },
];

const Arsenal = () => {
  return (
    <section className="arsenal scroll-reveal" id="arsenal" aria-label="Arsenal – Tools of the Trade">
      <div className="arsenal__inner">
        <header className="arsenal__header">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">05</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>Arsenal</span>
          </p>
          <h2 className="section-title">Arsenal — tools of the trade</h2>
          <p className="section-lead">Loadout I reach for when shipping real systems.</p>
        </header>

        <div className="arsenal__grid">
          {categories.map((cat, index) => (
            <article key={cat.title} className="arsenal__card">
              <p className="arsenal__card-num">0{index + 1}</p>
              <h3 className="arsenal__card-title">{cat.title}</h3>
              <ul className="arsenal__tags">
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Arsenal;

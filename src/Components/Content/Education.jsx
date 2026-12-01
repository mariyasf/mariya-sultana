import "./CSS/education.css";

const levels = [
  {
    level: 5,
    title: "Software Engineer & Team Lead",
    place: "mPair Technologies Ltd. · Present",
    detail:
      "Leading delivery of multi-tenant SaaS and ecommerce — backend architecture, GraphQL & REST APIs, MySQL optimization, and team guidance.",
  },
  {
    level: 4,
    title: "Adjunct Faculty",
    place: "Teaching CSE courses",
    detail: "CSE-2430 Competitive Programming · CSE-1221 Computer Programming II.",
  },
  {
    level: 3,
    title: "Teaching Assistant & Mentor",
    place: "International Islamic University Chittagong · Part-time",
    detail:
      "Computer Programming 1 & 2 Labs, Competitive Programming, and IIUC female CP boot-camp mentor.",
  },
  {
    level: 2,
    title: "BSc in Computer Science & Engineering",
    place: "International Islamic University Chittagong · 2019 – 2025",
    detail: "Kumira, Sitakunda, Chattogram.",
  },
  {
    level: 1,
    title: "HSC & SSC",
    place: "Chattogram",
    detail:
      "HSC — Posterpar A.K City Corp. Girls School & College · SSC — Goribe Newaz High School.",
  },
];

const Education = () => {
  return (
    <section className="journey scroll-reveal" id="journey" aria-label="The Journey">
      <div className="journey__inner">
        <header className="journey__header">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">04</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>The Journey</span>
          </p>
          <h2 className="section-title">The Journey</h2>
          <p className="section-lead">The route so far — every role a level.</p>
        </header>

        <ol className="journey__list">
          {levels.map((item) => (
            <li key={item.level} className="journey__item">
              <div className="journey__level">
                <span className="journey__level-label">Level</span>
                <span className="journey__level-num">{item.level}</span>
              </div>
              <div className="journey__body">
                <h3 className="journey__title">{item.title}</h3>
                <p className="journey__place">{item.place}</p>
                <p className="journey__detail">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Education;

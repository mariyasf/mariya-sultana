import { useState } from "react";
import "./CSS/education.css";

const tracks = [
  {
    id: "professional",
    label: "Professional",
    items: [
      {
        id: "mpair",
        title: "Software Engineer & Team Lead",
        place: "mPair Technologies Ltd.",
        time: "Present",
        current: true,
        detail:
          "Leading delivery of multi-tenant SaaS and ecommerce — backend architecture, GraphQL & REST APIs, MySQL optimization, and team guidance.",
      },
      {
        id: "faculty",
        title: "Adjunct Faculty",
        place: "International Islamic University Chittagong",
        time: "Ongoing",
        current: true,
        detail: "CSE-2430 Competitive Programming · CSE-1221 Computer Programming II.",
      },
      {
        id: "ta",
        title: "Teaching Assistant & Mentor",
        place: "International Islamic University Chittagong",
        time: "Part-time",
        detail:
          "Computer Programming 1 & 2 Labs, Competitive Programming, and female competitive programming boot-camp mentor.",
      },
    ],
  },
  {
    id: "educational",
    label: "Educational",
    items: [
      {
        id: "bsc",
        title: "BSc in Computer Science & Engineering",
        place: "International Islamic University Chittagong",
        time: "2019 – 2025",
        detail: "Kumira, Sitakunda, Chattogram.",
      },
      {
        id: "hsc",
        title: "HSC",
        place: "Posterpar A.K City Corp. Girls School & College · Chattogram",
        time: "2019",
        detail: "Higher Secondary Certificate.",
      },
      {
        id: "ssc",
        title: "SSC",
        place: "Goribe Newaz High School · Chattogram",
        time: "2017",
        detail: "Secondary School Certificate.",
      },
    ],
  },
];

const Education = () => {
  const [active, setActive] = useState(0);
  const current = tracks[active];

  const onKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? (active + 1) % tracks.length
        : (active - 1 + tracks.length) % tracks.length;
    setActive(next);
    document.getElementById(`journey-seg-${next}`)?.focus();
  };

  return (
    <section className="journey section-photo" id="journey" aria-label="The Journey">
      <div className="section-photo__stage" aria-hidden="true">
        <div className="section-photo__banner" />
        <div className="section-photo__veil" />
      </div>
      <div className="journey__inner section-photo__content scroll-reveal">
        <header className="journey__header">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">04</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>The Journey</span>
          </p>
          <h2 className="section-title">The Journey</h2>
          <p className="section-lead">
            Two paths. Switch between professional work and education.
          </p>
        </header>

        <div
          className="journey__switch"
          role="tablist"
          aria-label="Journey path"
          onKeyDown={onKeyDown}
        >
          {tracks.map((track, i) => {
            const selected = i === active;
            return (
              <button
                key={track.id}
                id={`journey-seg-${i}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="journey-panel"
                tabIndex={selected ? 0 : -1}
                className={`journey__seg ${selected ? "is-active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="journey__seg-label">{track.label}</span>
                <span className="journey__seg-count">{String(track.items.length).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>

        <div
          id="journey-panel"
          role="tabpanel"
          aria-labelledby={`journey-seg-${active}`}
          className="journey__panel"
          key={current.id}
        >
          <ol className="journey__list">
            {current.items.map((item) => (
              <li
                key={item.id}
                className={`journey__item ${item.current ? "is-current" : ""}`}
              >
                <div className="journey__when">
                  <span className="journey__time">{item.time}</span>
                  {item.current && <span className="journey__live">Now</span>}
                </div>
                <div className="journey__content">
                  <h3 className="journey__title">{item.title}</h3>
                  <p className="journey__place">{item.place}</p>
                  <p className="journey__detail">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Education;

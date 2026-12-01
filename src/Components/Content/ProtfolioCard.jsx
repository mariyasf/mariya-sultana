import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./CSS/protfolio.css";

const ProtfolioCard = ({ proj, index = 0 }) => {
  const { image, live_link, title, github_link, categories, filterTags } = proj;
  const isClient = Array.isArray(filterTags) && filterTags.includes("client");
  const missionNum = String(index + 1).padStart(3, "0");
  const tags = categories
    ? categories
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean)
        .slice(0, 4)
    : [];

  return (
    <article className="mission-card">
      <div className="mission-card__media">
        <img src={image} alt={title} loading="lazy" width="640" height="400" />
        <div className="mission-card__shade" aria-hidden="true" />
        <span className="mission-card__num">{missionNum}</span>
        {isClient && <span className="mission-card__badge">Client</span>}
      </div>

      <div className="mission-card__body">
        <p className="mission-card__meta">
          {isClient ? "Client delivery" : "Personal build"} · Web
        </p>
        <h3 className="mission-card__title">{title}</h3>

        {tags.length > 0 && (
          <ul className="mission-card__tags">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        <div className="mission-card__actions">
          <a
            href={live_link}
            target="_blank"
            rel="noopener noreferrer"
            className="mission-card__btn mission-card__btn--primary"
          >
            <FaExternalLinkAlt />
            <span>Live</span>
          </a>
          {github_link && github_link !== "#" && (
            <a
              href={github_link}
              target="_blank"
              rel="noopener noreferrer"
              className="mission-card__btn"
            >
              <FaGithub />
              <span>Code</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProtfolioCard;

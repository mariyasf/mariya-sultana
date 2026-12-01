import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./CSS/protfolio.css";

const TECH_HINT =
  /^(html5?|css3?|javascript|typescript|react|next\.?js|node\.?js|express\.?js|nestjs|graphql|rest\s*api|mysql|mongodb|sqlite|firebase|prisma|jwt|vite|tailwind|docker|nginx|vercel|cpanel\s*vps|exonhost|routing|pos|ecommerce|e-commerce)$/i;

const cleanTitle = (title = "") =>
  title.replace(/,\s*mPair Technologies Ltd\.?/i, "").trim();

const pickTags = (categories = "", limit = 4) => {
  const parts = categories
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean)
    .filter((c) => !/^client project$/i.test(c));

  const tech = parts.filter((c) => c.length <= 22 && TECH_HINT.test(c.replace(/\s+/g, " ")));
  const short = parts.filter((c) => c.length <= 28);
  const chosen = (tech.length ? tech : short).slice(0, limit);
  return chosen;
};

const ProtfolioCard = ({ proj, index = 0, featured = false }) => {
  const { image, live_link, title, github_link, categories, filterTags } = proj;
  const client = Array.isArray(filterTags) && filterTags.includes("client");
  const missionNum = String(index + 1).padStart(2, "0");
  const displayTitle = cleanTitle(title);
  const tags = pickTags(categories, featured ? 5 : 3);

  return (
    <article className={`mission-card ${featured ? "mission-card--featured" : ""}`}>
      <div className="mission-card__media">
        <img src={image} alt={displayTitle} loading="lazy" width="640" height="400" />
        <div className="mission-card__shade" aria-hidden="true" />
      </div>

      <div className="mission-card__body">
        <div className="mission-card__top">
          <p className="mission-card__meta">
            <span className="mission-card__num">M{missionNum}</span>
            <span className="mission-card__sep" aria-hidden="true" />
            <span>{client ? "Client delivery" : "Personal build"}</span>
          </p>
          {client && <span className="mission-card__kind">Client</span>}
        </div>

        <h3 className="mission-card__title">{displayTitle}</h3>
        {client && <p className="mission-card__place">mPair Technologies Ltd.</p>}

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
            <FaExternalLinkAlt aria-hidden="true" />
            <span>Live</span>
          </a>
          {github_link && github_link !== "#" && (
            <a
              href={github_link}
              target="_blank"
              rel="noopener noreferrer"
              className="mission-card__btn"
            >
              <FaGithub aria-hidden="true" />
              <span>Code</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProtfolioCard;

import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./CSS/Header.css";

const Header = () => {
  return (
    <section className="hero ambient-stage grain-overlay" id="header" aria-label="Mariya Sultana">
      <div className="hero__banner" aria-hidden="true" />
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__inner">
        <p className="section-eyebrow hero__eyebrow">
          <span className="section-eyebrow__num">01</span>
          <span className="section-eyebrow__rule" aria-hidden="true" />
          <span>TEAM LEAD SOFTWARE ENGINEER</span>
        </p>

        <h1 className="hero__title">
          <span className="hero__title-line">Mariya</span>
          <span className="hero__title-line text-horizon">Sultana</span>
        </h1>

        <p className="hero__role">mPair Technologies Ltd.</p>

        <p className="hero__tagline">I build products that ship end to end.</p>
        <p className="hero__desc">
          From crafting intuitive frontends with React and Next.js to building scalable SaaS
          backends with NestJS, GraphQL &amp; REST APIs, I take ideas from development to deployment
          through database design, server management, and CI/CD.
        </p>

        <div className="hero__actions">
          <a className="hero__btn hero__btn--primary" href="#portfolio">
            Explore my projects
          </a>
          <a
            className="hero__btn hero__btn--ghost"
            href="https://www.linkedin.com/in/mariyasf/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect
          </a>
        </div>

        <div className="hero__social">
          <a
            href="https://github.com/mariyasf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/mariyasf/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.facebook.com/maruuyaa36/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook />
          </a>
          <a
            href="https://twitter.com/mariyasf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
          >
            <FaXTwitter />
          </a>
        </div>
      </div>

      <a href="#about-me" className="hero__scroll" aria-label="Scroll to the next chapter">
        <span />
      </a>
    </section>
  );
};

export default Header;

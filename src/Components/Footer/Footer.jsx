import { FaLinkedin, FaFacebook, FaGithub } from "react-icons/fa";
import "./footer.css";

const year = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <p className="footer__name">Mariya Sultana</p>
          <p className="footer__tag">Team Lead · Software Engineer</p>
        </div>

        <nav className="footer__nav" aria-label="Social links">
          <a
            href="https://github.com/mariyasf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/mariyasf/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin aria-hidden="true" />
          </a>
          <a
            href="https://www.facebook.com/maruuyaa36/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook aria-hidden="true" />
          </a>
        </nav>

        <p className="footer__copy">© {year}</p>
      </div>
    </footer>
  );
};

export default Footer;

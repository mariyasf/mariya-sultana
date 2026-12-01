import { FaLinkedin, FaFacebook, FaGithub } from "react-icons/fa";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <p className="footer__name">Mariya Sultana</p>
          <p className="footer__tag">Engineer / Builder / Mentor</p>
        </div>
        <nav className="footer__nav" aria-label="Social links">
          <a href="https://github.com/mariyasf" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/mariyasf/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="https://www.facebook.com/maruuyaa36/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebook />
          </a>
        </nav>
        <a href="#header" className="footer__top">
          Back to top
        </a>
      </div>
    </footer>
  );
};

export default Footer;

import React from "react";
import "./navbar.css";

const NavBar = () => {
  const [openNav, setOpenNav] = React.useState(false);
  const [activeLink, setActiveLink] = React.useState("home");
  const scrollLockRef = React.useRef(0);

  React.useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 900) setOpenNav(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = openNav ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openNav]);

  React.useEffect(() => {
    const sections = [
      { id: "home", el: document.getElementById("header") },
      { id: "about", el: document.getElementById("about-me") },
      { id: "journey", el: document.getElementById("journey") },
      { id: "projects", el: document.getElementById("portfolio") },
      { id: "arsenal", el: document.getElementById("arsenal") },
      { id: "contact", el: document.getElementById("contact") },
    ].filter((s) => s.el);

    const onScroll = () => {
      if (Date.now() < scrollLockRef.current) return;
      const scrollY = window.scrollY;
      let current = "home";
      for (let i = sections.length - 1; i >= 0; i--) {
        const top = sections[i].el.offsetTop - 120;
        if (scrollY >= top) {
          current = sections[i].id;
          break;
        }
      }
      setActiveLink(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id) => {
    setActiveLink(id);
    setOpenNav(false);
    scrollLockRef.current = Date.now() + 700;
  };

  const navLinks = [
    { id: "home", label: "Home", href: "#header" },
    { id: "about", label: "About Me", href: "#about-me" },
    { id: "journey", label: "Journey", href: "#journey" },
    { id: "projects", label: "My Projects", href: "#portfolio" },
    { id: "arsenal", label: "Arsenal", href: "#arsenal" },
  ];

  const navList = (
    <ul className="nav-list">
      {navLinks.map((item) => (
        <li key={item.id} className="nav-item">
          <a
            className={`nav-link ${activeLink === item.id ? "active" : ""}`}
            href={item.href}
            onClick={() => handleNavClick(item.id)}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="navbar-container">
      <div className="desktop-nav">
        <a href="#header" className="navbar-logo" aria-label="Mariya Sultana — back to top">
          <img src="/favicon.jpeg" alt="" className="logo-img" width="40" height="40" />
        </a>
        <nav className="nav-menu" aria-label="Primary">
          {navList}
        </nav>
        <a href="#contact" className="btn-contact-nav" onClick={() => handleNavClick("contact")}>
          Contact
        </a>
      </div>

      <div className="mobile-nav">
        {openNav && (
          <div
            className="mobile-menu-overlay"
            onClick={() => setOpenNav(false)}
            onKeyDown={(e) => e.key === "Escape" && setOpenNav(false)}
            role="button"
            tabIndex={0}
            aria-label="Close menu"
          />
        )}
        <div className="mobile-header">
          <a href="#header" className="navbar-brand-mobile" aria-label="Mariya Sultana — back to top">
            <img src="/favicon.jpeg" alt="" className="logo-img" width="40" height="40" />
          </a>
          <button
            type="button"
            className={`mobile-menu-toggle ${openNav ? "is-open" : ""}`}
            onClick={() => setOpenNav((v) => !v)}
            aria-label={openNav ? "Close menu" : "Open menu"}
            aria-expanded={openNav}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        <div className={`mobile-menu ${openNav ? "open" : ""}`}>
          {navList}
          <a
            href="#contact"
            className="btn-contact-nav mobile-contact-btn"
            onClick={() => handleNavClick("contact")}
          >
            Contact
          </a>
        </div>
      </div>
    </div>
  );
};

export default NavBar;

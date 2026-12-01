import { useEffect } from "react";
import Footer from "../Footer/Footer";
import BackToTop from "../BackToTop/BackToTop";
import AboutMe from "./AboutMe";
import Arsenal from "./Arsenal";
import Contact from "./Contact";
import Education from "./Education";
import Header from "./Header";
import Protfolio from "./Protfolio";

const Content = () => {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".scroll-reveal"));

    const revealIfSeen = (el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("revealed");
      }
    };

    els.forEach(revealIfSeen);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("revealed");
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => observer.observe(el));

    const onScroll = () => els.forEach(revealIfSeen);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="site-content">
      <Header />
      <AboutMe />
      <Arsenal />
      <Education />
      <Protfolio />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Content;

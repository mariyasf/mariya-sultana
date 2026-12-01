import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./CSS/contact.css";

const FORM_ENDPOINT = "https://getform.io/f/pbmqgjvb";

const Contact = () => {
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setSubmitStatus("sending");
    try {
      const formData = new FormData(form);
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitStatus("success");
        form.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    }
  };

  return (
    <section className="contact ambient-stage scroll-reveal" id="contact" aria-label="Final Mission">
      <div className="contact__inner">
        <header className="contact__header">
          <p className="section-eyebrow">
            <span className="section-eyebrow__num">06</span>
            <span className="section-eyebrow__rule" aria-hidden="true" />
            <span>Final Mission</span>
          </p>
          <h2 className="section-title contact__title">
            Let&apos;s build something <span className="text-horizon">extraordinary.</span>
          </h2>
          <p className="section-lead">
            Have an interesting project, an engineering challenge, or an opportunity to collaborate?
          </p>
        </header>

        <div className="contact__grid">
          <aside className="contact__aside">
            <p className="contact__label">
              <span className="contact__label-rule" aria-hidden="true" />
              Direct lines
            </p>

            <ul className="contact__links">
              <li>
                <a href="mailto:mariasultanafahmida@gmail.com" className="contact__link">
                  <MdEmail aria-hidden="true" />
                  <span>mariasultanafahmida@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/mariyasf/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__link"
                >
                  <FaLinkedin aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/mariyasf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__link"
                >
                  <FaGithub aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </li>
            </ul>

            <a className="contact__cv" href="/Mariya-Sultana.pdf" download>
              Download CV
            </a>
          </aside>

          <form className="contact__form" onSubmit={handleSubmit} method="POST">
            <p className="contact__label">
              <span className="contact__label-rule" aria-hidden="true" />
              Send a message
            </p>
            <input type="hidden" name="form-name" value="contact" />
            <div className="contact__row">
              <label className="contact__field">
                <span className="sr-only">Your Name</span>
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label className="contact__field">
                <span className="sr-only">Your Email</span>
                <input type="email" name="email" placeholder="Your email" required />
              </label>
            </div>
            <label className="contact__field">
              <span className="sr-only">Subject</span>
              <input type="text" name="subject" placeholder="Subject" />
            </label>
            <label className="contact__field">
              <span className="sr-only">Message</span>
              <textarea name="message" rows="5" placeholder="Message" required />
            </label>

            {submitStatus === "success" && (
              <p className="contact__status contact__status--ok" role="status">
                Message sent. I&apos;ll get back to you soon.
              </p>
            )}
            {submitStatus === "error" && (
              <p className="contact__status contact__status--err" role="alert">
                Something went wrong. Please try again or email directly.
              </p>
            )}

            <button type="submit" className="contact__submit" disabled={submitStatus === "sending"}>
              {submitStatus === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

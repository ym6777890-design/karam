import { useState, type FormEvent } from "react";
import { siteConfig } from "../data/portfolio";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <section className="contact section-wrap page-gutter" id="contact" aria-labelledby="contact-title">
      <div className="contact__intro">
        <p className="eyebrow">The next frame</p>
        <h2 id="contact-title">{siteConfig.contactTitle}</h2>
        <p>{siteConfig.contactDescription}</p>
        <p className="contact__note">
          <span className="eyebrow__dot" aria-hidden="true" />
          Demo only — no message is transmitted.
        </p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          <span>Your name</span>
          <input autoComplete="name" name="name" placeholder="Name" required />
        </label>
        <label>
          <span>Your email</span>
          <input autoComplete="email" name="email" placeholder="Email address" required type="email" />
        </label>
        <label>
          <span>A few words</span>
          <textarea name="message" placeholder="Tell us what you have in mind" required rows={3} />
        </label>
        <div className="contact-form__submit">
          <button className="submit-button" type="submit">
            <span>{submitted ? "Try again" : "Send a note"}</span>
            <span aria-hidden="true">↗</span>
          </button>
          <p aria-live="polite" className="form-status" role="status">
            {submitted ? "Thanks — this demo form does not send or save your message." : ""}
          </p>
        </div>
      </form>
    </section>
  );
}

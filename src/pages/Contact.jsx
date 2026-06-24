import { useState } from "react";
import { CheckCircle2, Clock3, Mail, MapPin, Phone, Send } from "lucide-react";
import PageHero from "../components/PageHero";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Questions before your cut?"
        text="Send us a note and our team will get back to you. For appointments, online booking is always the fastest option."
      />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-details">
            <span className="eyebrow">Contact</span>
            <h2>We’re easy to reach.</h2>
            <p>Use the details below for general questions, accessibility needs, or help with an existing booking.</p>
            <div className="contact-list">
              <div><span><Mail /></span><div><small>Email</small><strong>hello@aenstudio.example</strong></div></div>
              <div><span><Phone /></span><div><small>Phone</small><strong>(555) 014-0288</strong></div></div>
              <div><span><MapPin /></span><div><small>Studio</small><strong>124 Example Street, Your City</strong></div></div>
              <div><span><Clock3 /></span><div><small>Hours</small><strong>Mon–Fri 9–7 · Sat 9–5 · Sun closed</strong></div></div>
            </div>
          </div>
          <form className="form-card contact-form" onSubmit={submit}>
            <span className="eyebrow">Send a message</span>
            <h2>How can we help?</h2>
            {sent && <div className="alert alert-success"><CheckCircle2 /> Message received. We’ll be in touch soon.</div>}
            <div className="form-row">
              <label>Name<input required placeholder="Your name" /></label>
              <label>Email<input required type="email" placeholder="you@example.com" /></label>
            </div>
            <label>Subject<select required defaultValue=""><option value="" disabled>Choose a subject</option><option>General question</option><option>Existing booking</option><option>Service advice</option><option>Accessibility</option></select></label>
            <label>Message<textarea required rows="6" placeholder="Tell us what you need…" /></label>
            <button className="button button-accent button-large" type="submit"><Send size={18} /> Send message</button>
          </form>
        </div>
      </section>
    </>
  );
}

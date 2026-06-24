import {
  ArrowRight,
  CalendarCheck,
  Check,
  Clock3,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

const features = [
  {
    icon: CalendarCheck,
    title: "Booking without the back-and-forth",
    text: "Choose your service, barber, and time in less than a minute.",
  },
  {
    icon: Users,
    title: "Professionals you can trust",
    text: "A skilled, detail-obsessed team focused on cuts that feel like you.",
  },
  {
    icon: Clock3,
    title: "Times that work around you",
    text: "Browse live availability and keep every appointment in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Your personal cut history",
    text: "Create an account to manage bookings and make every return visit easier.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="pulse-dot" />
              Now taking online appointments
            </div>
            <h1>Your next great cut, <em>already sorted.</em></h1>
            <p>
              AEN brings sharp craft and effortless booking together. Pick your
              service, choose your barber, and walk in ready.
            </p>
            <div className="hero-actions">
              <Link className="button button-accent button-large" to="/book">
                Book appointment <ArrowRight size={19} />
              </Link>
              <Link className="button button-ghost button-large" to="/signup">
                Create account
              </Link>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack">
                <span>A</span><span>E</span><span>N</span>
              </div>
              <div>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} fill="currentColor" />)}
                </div>
                <small>Loved by our regulars</small>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="AEN appointment preview">
            <div className="visual-frame">
              <div className="visual-texture" />
              <div className="visual-monogram">AEN</div>
              <div className="floating-card appointment-card">
                <div className="floating-icon"><Check size={18} /></div>
                <div>
                  <span>Appointment confirmed</span>
                  <strong>Skin Fade · Friday, 3:30 PM</strong>
                </div>
              </div>
              <div className="floating-card rating-card">
                <Sparkles size={19} />
                <span>Precision in every detail</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <span>PRECISE CRAFT</span>
          <span>ONLINE BOOKING</span>
          <span>4 EXPERT BARBERS</span>
          <span>RELAXED STUDIO</span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Why AEN</span>
              <h2>A better way to get a haircut.</h2>
            </div>
            <p>
              We’ve taken the friction out of the usual barber visit, without
              taking away the craft, care, or conversation.
            </p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }, index) => (
              <article className="feature-card" key={title}>
                <div className="feature-number">0{index + 1}</div>
                <div className="feature-icon"><Icon size={22} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Popular services</span>
              <h2>Find your finish.</h2>
            </div>
            <Link className="inline-link" to="/services">
              View all services <ArrowRight size={18} />
            </Link>
          </div>
          <div className="service-grid home-services">
            {services.slice(0, 3).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-panel">
          <div>
            <span className="eyebrow eyebrow-light">Fresh starts here</span>
            <h2>Ready when you are.</h2>
            <p>Book your chair in a few taps. No calls, no waiting, no guesswork.</p>
          </div>
          <Link className="button button-accent button-large" to="/book">
            Choose a time <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </>
  );
}

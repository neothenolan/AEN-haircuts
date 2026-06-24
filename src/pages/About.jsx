import { ArrowRight, Eye, Heart, Scissors, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About AEN"
        title="Craft-led. Client-first. Refreshingly simple."
        text="AEN is a modern barber studio built around one idea: getting a great haircut should feel easy at every step."
      />
      <section className="section">
        <div className="container about-grid">
          <div className="about-art">
            <span className="about-monogram">AEN</span>
            <div className="about-badge"><Scissors /> Est. for the next generation</div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">Our approach</span>
            <h2>Old-school attention. New-school experience.</h2>
            <p>
              We believe the best barber visits combine technical precision with genuine
              understanding. That means listening first, cutting with intention, and
              helping you leave with a style that works beyond the studio.
            </p>
            <p>
              AEN also makes the practical side effortless. Online booking, a personal
              dashboard, and clear service options mean less admin and more time in the chair.
            </p>
            <Link className="button button-dark" to="/services">Explore our services <ArrowRight /></Link>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="section-heading centered-heading">
            <span className="eyebrow">What guides us</span>
            <h2>Simple values, done properly.</h2>
          </div>
          <div className="value-grid">
            <article><Eye /><h3>Attention</h3><p>We notice the details, ask the right questions, and never rush the finish.</p></article>
            <article><Heart /><h3>Comfort</h3><p>A warm, inclusive studio where every client can settle in and feel understood.</p></article>
            <article><Zap /><h3>Ease</h3><p>Clear choices, smooth booking, and a reliable experience from screen to studio.</p></article>
          </div>
        </div>
      </section>
    </>
  );
}

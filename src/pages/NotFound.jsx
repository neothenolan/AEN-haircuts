import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section not-found">
      <span className="eyebrow">404</span>
      <h1>This page missed its appointment.</h1>
      <p>Let’s get you back to the studio.</p>
      <Link className="button button-accent" to="/"><ArrowLeft /> Back home</Link>
    </section>
  );
}

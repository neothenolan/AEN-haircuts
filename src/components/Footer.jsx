import { Instagram, MapPin, Scissors } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link className="brand brand-light" to="/">
            <span className="brand-mark"><Scissors size={20} /></span>
            <span>AEN</span>
          </Link>
          <p className="footer-copy">
            Sharp cuts. Simple booking. A better barber experience from start to finish.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/services">Services</Link>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Visit</h3>
          <p><MapPin size={16} /> 124 Example Street, Your City</p>
          <p><Instagram size={16} /> @aen.studio</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} AEN Studio</span>
        <span>AEN is an example/demo business website.</span>
      </div>
    </footer>
  );
}

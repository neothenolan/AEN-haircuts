import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, Scissors, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navItems = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/" aria-label="AEN home">
          <span className="brand-mark"><Scissors size={20} /></span>
          <span>AEN</span>
        </Link>

        <button
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${open ? "is-open" : ""}`}>
          <div className="nav-main">
            {navItems.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="nav-actions">
            {user ? (
              <>
                <Link className="text-button" to="/dashboard">Dashboard</Link>
                <button className="button button-small button-dark" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link className="text-button" to="/login">Log in</Link>
                <Link className="button button-small button-accent" to="/signup">
                  Create account
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

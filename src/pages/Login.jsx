import { useState } from "react";
import { ArrowRight, CalendarDays, Eye, EyeOff, LogIn } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const destination = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search || ""}`
    : "/dashboard";

  const submit = (event) => {
    event.preventDefault();
    if (!form.email || !form.password) {
      setError("Enter both your email and password to continue.");
      return;
    }
    const result = login(form.email, form.password);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    navigate(destination, { replace: true });
  };

  return (
    <section className="auth-page">
      <div className="auth-aside login-aside">
        <div className="auth-aside-content">
          <div className="quote-mark">“</div>
          <blockquote>Great service begins before you walk through the door.</blockquote>
          <div className="mini-appointment">
            <CalendarDays />
            <div><span>Next opening</span><strong>Today · 4:20 PM</strong></div>
          </div>
        </div>
      </div>
      <div className="auth-form-wrap">
        <form className="form-card auth-form" onSubmit={submit}>
          <div className="form-icon"><LogIn /></div>
          <span className="eyebrow">Welcome back</span>
          <h2>Pick up where you left off.</h2>
          <p className="form-intro">Log in to manage or make a booking.</p>
          {location.state?.from && (
            <div className="alert alert-info">Log in first, then we’ll take you straight to booking.</div>
          )}
          {error && <div className="alert alert-error">{error}</div>}
          <label>
            Email address
            <input type="email" value={form.email} onChange={(event) => { setForm({ ...form, email: event.target.value }); setError(""); }} placeholder="you@example.com" autoComplete="email" />
          </label>
          <label>
            Password
            <div className="input-with-icon">
              <input type={showPassword ? "text" : "password"} value={form.password} onChange={(event) => { setForm({ ...form, password: event.target.value }); setError(""); }} placeholder="Your password" autoComplete="current-password" />
              <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label="Toggle password visibility">
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </label>
          <button className="button button-accent button-full button-large" type="submit">
            Log in <ArrowRight size={19} />
          </button>
          <p className="auth-switch">New to AEN? <Link to="/signup">Create an account</Link></p>
        </form>
      </div>
    </section>
  );
}

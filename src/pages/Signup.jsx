import { useState } from "react";
import { ArrowRight, CheckCircle2, Eye, EyeOff, LockKeyhole, UserPlus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: "" });
    setMessage("");
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.password) next.password = "Please create a password.";
    else if (form.password.length < 8) next.password = "Use at least 8 characters.";
    if (form.password !== form.confirmPassword) next.confirmPassword = "Your passwords don’t match.";
    return next;
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    const result = signup(form);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    navigate("/dashboard", { replace: true, state: { notice: "Account created successfully. Welcome to AEN." } });
  };

  return (
    <section className="auth-page">
      <div className="auth-aside">
        <div className="auth-aside-content">
          <span className="eyebrow eyebrow-light">Your chair, your schedule</span>
          <h1>Good hair days should be easy to plan.</h1>
          <p>Create your account to book faster and keep every appointment in one clean dashboard.</p>
          <ul className="check-list">
            <li><CheckCircle2 /> Manage upcoming bookings</li>
            <li><CheckCircle2 /> Cancel anytime before your visit</li>
            <li><CheckCircle2 /> Keep your appointment history</li>
          </ul>
        </div>
      </div>
      <div className="auth-form-wrap">
        <form className="form-card auth-form" onSubmit={submit} noValidate>
          <div className="form-icon"><UserPlus /></div>
          <span className="eyebrow">Create account</span>
          <h2>Let’s get you set up.</h2>
          <p className="form-intro">It only takes a minute.</p>

          {message && <div className="alert alert-error">{message}</div>}

          <label>
            Full name
            <input name="name" value={form.name} onChange={update} placeholder="Jordan Lee" autoComplete="name" />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>
          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={update} placeholder="jordan@example.com" autoComplete="email" />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>
          <label>
            Password
            <div className="input-with-icon">
              <input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={update} placeholder="At least 8 characters" autoComplete="new-password" />
              <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label="Toggle password visibility">
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.password && <span className="field-error">{errors.password}</span>}
          </label>
          <label>
            Confirm password
            <input name="confirmPassword" type={showPassword ? "text" : "password"} value={form.confirmPassword} onChange={update} placeholder="Repeat your password" autoComplete="new-password" />
            {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
          </label>
          <button className="button button-accent button-full button-large" type="submit">
            Create my account <ArrowRight size={19} />
          </button>
          <div className="secure-note"><LockKeyhole size={15} /> Demo data stays in this browser.</div>
          <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
        </form>
      </div>
    </section>
  );
}

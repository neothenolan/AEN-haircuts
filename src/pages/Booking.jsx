import { useMemo, useState } from "react";
import { CalendarCheck, CheckCircle2, Clock, Scissors, UserRound } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { barbers, services } from "../data/services";

const BOOKINGS_KEY = "aen_bookings";
const readBookings = () => {
  try {
    return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "[]");
  } catch {
    return [];
  }
};

export default function Booking() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const initialService = services.some((service) => service.id === searchParams.get("service"))
    ? searchParams.get("service")
    : services[0].id;
  const [form, setForm] = useState({
    serviceId: initialService,
    barber: "",
    date: "",
    time: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(null);

  const selectedService = useMemo(
    () => services.find((service) => service.id === form.serviceId),
    [form.serviceId],
  );
  const minDate = new Date().toISOString().split("T")[0];

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  };

  const submit = (event) => {
    event.preventDefault();
    if (!form.serviceId || !form.barber || !form.date || !form.time) {
      setError("Choose a service, barber, date, and time to confirm your booking.");
      return;
    }
    const booking = {
      id: crypto.randomUUID(),
      userEmail: user.email,
      serviceId: selectedService.id,
      service: selectedService.name,
      price: selectedService.price,
      duration: selectedService.duration,
      barber: form.barber,
      date: form.date,
      time: form.time,
      notes: form.notes.trim(),
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify([...readBookings(), booking]));
    setConfirmed(booking);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (confirmed) {
    return (
      <section className="section success-page">
        <div className="container">
          <div className="success-card">
            <div className="success-icon"><CheckCircle2 /></div>
            <span className="eyebrow">Booking confirmed</span>
            <h1>You’re all set, {user.name.split(" ")[0]}.</h1>
            <p>We’ve saved this appointment to your dashboard.</p>
            <div className="confirmation-ticket">
              <div><span>Service</span><strong>{confirmed.service}</strong></div>
              <div><span>With</span><strong>{confirmed.barber}</strong></div>
              <div><span>Date</span><strong>{new Date(`${confirmed.date}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</strong></div>
              <div><span>Time</span><strong>{confirmed.time}</strong></div>
            </div>
            <div className="success-actions">
              <Link className="button button-accent" to="/dashboard">View dashboard</Link>
              <button className="button button-secondary" onClick={() => { setConfirmed(null); setForm({ ...form, date: "", time: "", notes: "" }); }}>
                Book another
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section booking-page">
      <div className="container">
        <div className="booking-heading">
          <span className="eyebrow">Book your chair</span>
          <h1>Let’s find your time.</h1>
          <p>Choose the details below. Your booking will be saved instantly.</p>
        </div>
        <div className="booking-layout">
          <form className="form-card booking-form" onSubmit={submit}>
            {error && <div className="alert alert-error">{error}</div>}
            <div className="form-section">
              <div className="form-section-title"><Scissors /><div><span>Step 1</span><h2>Choose your service</h2></div></div>
              <div className="option-grid">
                {services.map((service) => (
                  <label className={`option-card ${form.serviceId === service.id ? "selected" : ""}`} key={service.id}>
                    <input type="radio" name="serviceId" value={service.id} checked={form.serviceId === service.id} onChange={update} />
                    <span><strong>{service.name}</strong><small>{service.duration} min · ${service.price}</small></span>
                    <CheckCircle2 />
                  </label>
                ))}
              </div>
            </div>
            <div className="form-section">
              <div className="form-section-title"><UserRound /><div><span>Step 2</span><h2>Choose your barber</h2></div></div>
              <select name="barber" value={form.barber} onChange={update}>
                <option value="">Select a barber</option>
                {barbers.map((barber) => <option key={barber}>{barber}</option>)}
              </select>
            </div>
            <div className="form-section">
              <div className="form-section-title"><Clock /><div><span>Step 3</span><h2>Pick a date and time</h2></div></div>
              <div className="form-row">
                <label>Date<input type="date" name="date" min={minDate} value={form.date} onChange={update} /></label>
                <label>Time<select name="time" value={form.time} onChange={update}>
                  <option value="">Select a time</option>
                  {["9:00 AM", "10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "3:30 PM", "4:20 PM", "5:30 PM"].map((time) => <option key={time}>{time}</option>)}
                </select></label>
              </div>
            </div>
            <div className="form-section">
              <label>Notes or special requests <span className="optional">(optional)</span>
                <textarea name="notes" value={form.notes} onChange={update} rows="4" placeholder="Tell us anything that will help us prepare…" />
              </label>
            </div>
            <button className="button button-accent button-full button-large" type="submit">
              <CalendarCheck size={20} /> Confirm booking
            </button>
          </form>
          <aside className="booking-summary">
            <span className="eyebrow">Your appointment</span>
            <h2>{selectedService.name}</h2>
            <p>{selectedService.description}</p>
            <div className="summary-line"><span>Duration</span><strong>{selectedService.duration} minutes</strong></div>
            <div className="summary-line"><span>Price</span><strong>${selectedService.price}</strong></div>
            <div className="summary-line"><span>Barber</span><strong>{form.barber || "Not selected"}</strong></div>
            <div className="summary-total"><span>Total</span><strong>${selectedService.price}</strong></div>
            <small>No payment is required for this demo booking.</small>
          </aside>
        </div>
      </div>
    </section>
  );
}

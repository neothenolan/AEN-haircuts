import { useMemo, useState } from "react";
import { CalendarPlus, CalendarX2, Clock3, LogOut, Scissors, Sparkles } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const BOOKINGS_KEY = "aen_bookings";
const readBookings = () => {
  try {
    return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "[]");
  } catch {
    return [];
  }
};

const bookingDate = (booking) => {
  const [time, period] = booking.time.split(" ");
  let [hours, minutes] = time.split(":").map(Number);
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return new Date(`${booking.date}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`);
};

function BookingItem({ booking, onCancel, past }) {
  const date = new Date(`${booking.date}T12:00:00`);
  return (
    <article className={`booking-item ${past ? "past-booking" : ""}`}>
      <div className="booking-date-block">
        <span>{date.toLocaleDateString("en-US", { month: "short" })}</span>
        <strong>{date.getDate()}</strong>
      </div>
      <div className="booking-item-main">
        <div>
          <span className="booking-status">{past ? "Completed" : "Confirmed"}</span>
          <h3>{booking.service}</h3>
          <p>with {booking.barber} · {booking.time} · {booking.duration} min</p>
        </div>
        {!past && (
          <button className="cancel-button" onClick={() => onCancel(booking.id)}>
            <CalendarX2 size={17} /> Cancel
          </button>
        )}
      </div>
    </article>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [bookings, setBookings] = useState(() =>
    readBookings().filter((booking) => booking.userEmail === user.email),
  );
  const [notice, setNotice] = useState(location.state?.notice || "");
  const now = new Date();
  const upcoming = useMemo(
    () => bookings.filter((booking) => bookingDate(booking) >= now).sort((a, b) => bookingDate(a) - bookingDate(b)),
    [bookings],
  );
  const past = useMemo(
    () => bookings.filter((booking) => bookingDate(booking) < now).sort((a, b) => bookingDate(b) - bookingDate(a)),
    [bookings],
  );

  const cancelBooking = (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    const all = readBookings().filter((booking) => booking.id !== id);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(all));
    setBookings((items) => items.filter((booking) => booking.id !== id));
    setNotice("Your booking has been cancelled.");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <section className="section dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <span className="eyebrow">Your dashboard</span>
            <h1>Good to see you, {user.name.split(" ")[0]}.</h1>
            <p>Here’s everything happening with your AEN appointments.</p>
          </div>
          <div className="dashboard-actions">
            <Link className="button button-accent" to="/book"><CalendarPlus size={18} /> New booking</Link>
            <button className="button button-secondary" onClick={handleLogout}><LogOut size={18} /> Log out</button>
          </div>
        </div>
        {notice && <div className="alert alert-success dismissible">{notice}<button onClick={() => setNotice("")}>×</button></div>}
        <div className="stats-grid">
          <article><span className="stat-icon"><Scissors /></span><div><strong>{bookings.length}</strong><span>Total bookings</span></div></article>
          <article><span className="stat-icon"><Clock3 /></span><div><strong>{upcoming.length}</strong><span>Upcoming</span></div></article>
          <article><span className="stat-icon"><Sparkles /></span><div><strong>{past.length}</strong><span>Completed visits</span></div></article>
        </div>
        <div className="dashboard-content">
          <div className="dashboard-section">
            <div className="dashboard-section-heading"><div><span className="eyebrow">Up next</span><h2>Upcoming bookings</h2></div></div>
            {upcoming.length ? (
              <div className="booking-list">{upcoming.map((booking) => <BookingItem key={booking.id} booking={booking} onCancel={cancelBooking} />)}</div>
            ) : (
              <div className="empty-state">
                <div><CalendarPlus /></div>
                <h3>You have no bookings yet</h3>
                <p>Your next fresh cut is only a few taps away.</p>
                <Link className="button button-accent" to="/book">Book an appointment</Link>
              </div>
            )}
          </div>
          {past.length > 0 && (
            <div className="dashboard-section">
              <div className="dashboard-section-heading"><div><span className="eyebrow">History</span><h2>Past bookings</h2></div></div>
              <div className="booking-list">{past.map((booking) => <BookingItem key={booking.id} booking={booking} past />)}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

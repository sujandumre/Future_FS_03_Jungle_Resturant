
import { useState } from "react";
import axios from "axios";
import { ArrowUpRight, CalendarDays, Users } from "lucide-react";
import "./Reservation.css";

const initialFormData = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "2",
  occasion: "",
  paymentMethod: "Cash",
  message: "",
};

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function Reservation() {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [reservation, setReservation] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const payload = {
        ...formData,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        guests: Number(formData.guests),
        message: formData.message.trim(),
      };

      const response = await axios.post(
        `${API_URL}/api/reservations`,
        payload
      );

      setReservation(response.data.reservation);
      setSubmitted(true);
      setFormData(initialFormData);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Unable to submit your reservation. Please try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleNewReservation = () => {
    setSubmitted(false);
    setReservation(null);
    setError("");
  };

  return (
    <section className="reservation-section" id="reservation">
      <div className="reservation-container">

        <div className="reservation-intro">
          <span className="section-eyebrow">
            MAKE A RESERVATION
          </span>

          <h2>
            Your Table,
            <br />
            <span>Our Pleasure.</span>
          </h2>

          <p>
            Planning a visit? Let us know when you're coming
            and we'll get back to you to confirm your reservation.
          </p>

          <div className="reservation-note">
            <CalendarDays size={22} />
            <div>
              <h4>Plan Your Visit</h4>
              <p>
                Send us your preferred date and time.
                Our team will confirm availability.
              </p>
            </div>
          </div>

          <div className="reservation-note">
            <Users size={22} />
            <div>
              <h4>Group Reservations</h4>
              <p>
                Tell us about your gathering or special occasion.
              </p>
            </div>
          </div>
        </div>

        <div className="reservation-form-wrapper">
          <div className="reservation-form-heading">
            <span>BOOK YOUR TABLE</span>
            <h3>Reservation Request</h3>
          </div>

          {submitted ? (
            <div className="reservation-success" role="status">
              <h3>Thank You!</h3>

              <p>
                Your reservation request has been submitted successfully.
                Our team will contact you to confirm your booking.
              </p>

              {reservation && (
                <p>
                  <strong>Reservation ID:</strong>{" "}
                  {reservation._id}
                </p>
              )}

              <button
                type="button"
                onClick={handleNewReservation}
              >
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="reservation-fields">

                <div className="reservation-field">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="reservation-field">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+977 98XXXXXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="reservation-field full-width">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="reservation-field">
                  <label htmlFor="date">Reservation Date *</label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={new Date().toLocaleDateString("en-CA")}
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="reservation-field">
                  <label htmlFor="time">Preferred Time *</label>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="reservation-field">
                  <label htmlFor="guests">Number of Guests</label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
                      (number) => (
                        <option key={number} value={number}>
                          {number} {number === 1 ? "Guest" : "Guests"}
                        </option>
                      )
                    )}
                    <option value="11">11+ Guests</option>
                  </select>
                </div>

                <div className="reservation-field">
                  <label htmlFor="occasion">Occasion</label>
                  <select
                    id="occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                  >
                    <option value="">Select occasion</option>
                    <option value="Regular Dining">Regular Dining</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Business Meeting">Business Meeting</option>
                    <option value="Family Gathering">Family Gathering</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="reservation-field full-width">
                  <label htmlFor="paymentMethod">
                    Preferred Payment Method
                  </label>

                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                  >
                    <option value="Cash">Cash at Restaurant</option>
                    <option value="eSewa">eSewa</option>
                    <option value="Khalti">Khalti</option>
                    <option value="QR">QR Payment</option>
                  </select>

                  <small>
                    Payment arrangements will be confirmed by the restaurant.
                  </small>
                </div>

                <div className="reservation-field full-width">
                  <label htmlFor="message">Special Requests</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    placeholder="Any additional requests?"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

              </div>

              {error && (
                <p className="reservation-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="reservation-submit"
                disabled={loading}
              >
                {loading
                  ? "Submitting..."
                  : "Submit Reservation Request"}

                {!loading && <ArrowUpRight size={18} />}
              </button>

              <p className="reservation-disclaimer">
                Your reservation is subject to availability
                and confirmation by our team.
              </p>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}

export default Reservation;

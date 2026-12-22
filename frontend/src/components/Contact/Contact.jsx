import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  // Instagram,
  
} from "lucide-react";

import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Contact API integration will be added next.
    console.log("Contact form:", formData);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-heading">
          <span className="contact-subtitle">GET IN TOUCH</span>
          <h2>We'd Love to Hear From You</h2>
          <p>
            Have a question, planning a visit, or need assistance?
            Get in touch with us.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>
              We're always happy to welcome you and answer
              your questions.
            </p>

            <div className="contact-info-item">
              <MapPin />
              <div>
                <h4>Our Location</h4>
                <p>Waling 10 Naya Bazar, Syangja, Nepal</p>
              </div>
            </div>

            <div className="contact-info-item">
              <Phone />
              <div>
                <h4>Phone Number</h4>
                <p>+977 9849946178</p>
              </div>
            </div>

            <div className="contact-info-item">
              <Mail />
              <div>
                <h4>Email Address</h4>
                <p>contact@thejungle.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <Clock />
              <div>
                <h4>Opening Hours</h4>
                <p>Everyday: 07:00 AM - 10:00 PM</p>
              </div>
            </div>

            {/* <div className="contact-socials">
  <a href="#" aria-label="Instagram">
    <Instagram />
  </a>
</div> */}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send Us a Message</h3>

            <div className="contact-input-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-row">
              <div className="contact-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="contact-input-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="How can we help?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Your Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
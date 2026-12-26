import { Link } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  // Facebook,
  // Instagram,
  ArrowUp,
} from "lucide-react";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <h2>THE JUNGLE</h2>
          <span>RESTAURANT & BAR</span>

          <p>
            Escape into nature, enjoy exceptional food, and create
            unforgettable moments with every visit.
          </p>

          {/* <div className="footer-socials">
            <a href="#" aria-label="Facebook"><Facebook size={19} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={19} /></a>
          </div> */}
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <a href="/#about">About Us</a>
          <a href="/#menu">Our Menu</a>
          <a href="/#reservation">Reservation</a>
          <a href="/#contact">Contact Us</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <p><MapPin size={17} /> Waling 10 Naya Bazar, Syangja, Nepal</p>
          <p><Phone size={17} /> +977 9849946178</p>
          <p><Mail size={17} /> contact@thejungle.com</p>
        </div>

        {/* Opening Hours */}
        <div className="footer-hours">
          <h3>Opening Hours</h3>
          <p><Clock size={17} /> Every Day: <span>07:00 AM - 10:00 PM</span></p>
          
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} The Jungle Restaurant & Bar. All Rights Reserved.</p>

        <a href="#" onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}>
          {/* Back to Top <ArrowUp size={15} /> */}
        </a>
      </div>
    </footer>
  );
}

export default Footer;
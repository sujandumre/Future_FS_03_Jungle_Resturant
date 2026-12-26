
import { ArrowUpRight } from "lucide-react";
import "./About.css";
import {Link} from "react-router-dom";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-image-wrapper">
          <img
            src="./images/ourstory.png"
            alt="Elegant restaurant dining experience"
            className="about-image"
          />

          <div className="about-image-label">
            <span>THE JUNGLE</span>
            <small>RESTAURANT & BAR</small>
          </div>
        </div>

        <div className="about-content">
          <span className="section-eyebrow">
            OUR STORY
          </span>

          <h2>
            More Than a Meal,
            <br />
            <span>It's an Experience.</span>
          </h2>

          <p className="about-description">
            Welcome to The Jungle Restaurant & Bar, a place
            to enjoy good food, refreshing drinks and meaningful
            moments with the people who matter.
          </p>

          <p className="about-description secondary">
            Whether you're gathering with friends, celebrating
            a special occasion or simply taking a break from
            your day, we invite you to relax and enjoy the experience.
          </p>

          {/* <a href="#menu" className="about-link">
            Discover Our Menu
            <ArrowUpRight size={18} />
          </a> */}
          <Link to="/menu" className="about-link">
          Discover Our Menu
          <ArrowUpRight size={18} /></Link>

          <div className="about-bottom-line">
            <span />
            <p>GOOD FOOD. GOOD COMPANY. GREAT MOMENTS.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;

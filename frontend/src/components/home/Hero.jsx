
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />

      <div className="hero-content">
        <span className="hero-eyebrow">
          <span /> A PLACE TO UNWIND & CONNECT
        </span>

        <h1>
          Escape Into
          <br />
          <span>The Jungle.</span>
        </h1>

        <p className="hero-description">
          Good food, refreshing drinks and memorable moments.
          Discover a place to relax, connect and enjoy.
        </p>

        <div className="hero-actions">
          <a href="#menu" className="hero-primary-btn">
            Explore Our Menu <ArrowUpRight size={17} />
          </a>

          <a href="#reservation" className="hero-secondary-btn">
            Reserve a Table
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <a href="#about" className="hero-scroll">
          <ArrowDown size={16} />
          <span>SCROLL TO EXPLORE</span>
        </a>

        <span className="hero-location">
          WALING, SYANGJA · NEPAL
        </span>
      </div>
    </section>
  );
}

export default Hero;

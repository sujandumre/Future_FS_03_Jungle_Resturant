
// import { ArrowDown, ArrowUpRight } from "lucide-react";
// import "./Hero.css";

// function Hero() {
//   return (
//     <section className="hero" id="home">
      
//       <div className="hero-overlay" />

//       <div className="back-image">
//         <img  className="new" src="./images/hero.png" alt="heropage"/>
      
//        <div className="hero-content">
//         <span className="hero-eyebrow">
//           <span /> A PLACE TO UNWIND & CONNECT
//         </span>

        
//         <h1>
//           Escape Into
//           <br />
//           <span>The Jungle.</span>
//         </h1>

//         <p className="hero-description">
//           Good food, refreshing drinks and memorable moments.
//           Discover a place to relax, connect and enjoy.
//         </p>

//         <div className="hero-actions">
//           <a href="#menu" className="hero-primary-btn">
//             Explore Our Menu <ArrowUpRight size={17} />
//           </a>

//           <a href="#reservation" className="hero-secondary-btn">
//             Reserve a Table
//           </a>
//         </div>
//       </div>

//       <div className="hero-bottom">
//         <a href="#about" className="hero-scroll">
//           <ArrowDown size={16} />
//           <span>SCROLL TO EXPLORE</span>
//         </a>

//         <span className="hero-location">
//           WALING, SYANGJA · NEPAL
//         </span>
//       </div>
//     </div>
//     </section>
//   );
// }

// export default Hero;



import { ArrowDown, ArrowUpRight } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background Image */}
      <div className="back-image">
        <img
          className="hero-image"
          src="/images/hero.png"
          alt="Jungle restaurant"
        />
      </div>

      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* Hero Text Content */}
      <div className="hero-content">

        <span className="hero-eyebrow">
          <span></span>
          A PLACE TO UNWIND & CONNECT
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

          {/* <a href="#reservation" className="hero-secondary-btn">
            Reserve a Table
          </a> */}
          <Link to="/reservation" className="navbar-booking">
          Reserve a Table <ArrowUpRight size={16} />
        </Link>
        </div>

      </div>

      {/* Bottom Content */}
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

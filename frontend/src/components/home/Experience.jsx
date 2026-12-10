
import { ArrowUpRight } from "lucide-react";
import "./Experience.css";

const galleryImages = [
  {
    image:
      "./images/experience01.png",
    title: "The Atmosphere",
    category: "OUR SPACE",
    className: "gallery-large",
  },
  {
    image:
      "./images/experience02.png",
    title: "Fine Dining",
    category: "DINING",
    className: "gallery-small",
  },
  {
    image:
      "./images/experience03.png",
    title: "Refreshing Moments",
    category: "DRINKS",
    className: "gallery-small",
  },
  {
    image:
      "./images/experience04.png",
    title: "Special Gatherings",
    category: "CELEBRATIONS",
    className: "gallery-wide",
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <div className="experience-heading">
          <div>
            <span className="experience-eyebrow">
              THE JUNGLE EXPERIENCE
            </span>

            <h2>
              Moments Worth
              <br />
              <span>Remembering.</span>
            </h2>
          </div>

          <p>
            Every visit has a story. Discover the atmosphere,
            dining and memorable moments that make an experience
            special.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <article
              className={`gallery-item ${item.className}`}
              key={item.title}
            >
              <img src={item.image} alt={item.title} />

              <div className="gallery-overlay">
                <div>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>

                <span className="gallery-index">
                  0{index + 1}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="experience-footer">
          <p>GOOD FOOD. GOOD COMPANY. GREAT MEMORIES.</p>

          <a href="#contact">
            Get in Touch <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Experience;

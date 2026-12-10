
import { ArrowUpRight } from "lucide-react";
import "./MenuPreview.css";

const categories = [
  {
    number: "01",
    title: "Food",
    description:
      "Discover delicious dishes prepared to make every visit memorable.",
    image:
      "./images/menupreview01.png",
  },
  {
    number: "02",
    title: "Drinks",
    description:
      "Explore refreshing beverages and drinks for every occasion.",
    image:
      "./images/menupreview02.png",
  },
  {
    number: "03",
    title: "Packages",
    description:
      "Explore special dining options for gatherings and celebrations.",
    image:
      "./images/menupreview03.png",
  },
];

function MenuPreview() {
  return (
    <section className="menu-section" id="menu">
      <div className="menu-container">
        <div className="menu-heading">
          <div>
            <span className="section-eyebrow">DISCOVER OUR MENU</span>
            <h2>
              A Taste of <span>The Jungle.</span>
            </h2>
          </div>

          <p>
            Good food and refreshing drinks come together
            to create moments worth remembering.
          </p>
        </div>

        <div className="menu-grid">
          {categories.map((category) => (
            <article className="menu-card" key={category.number}>
              <div className="menu-card-image">
                <img src={category.image} alt={category.title} />

                <span className="menu-number">
                  {category.number}
                </span>

                <a
                  href="#contact"
                  className="menu-card-arrow"
                  aria-label={`Explore ${category.title}`}
                >
                  <ArrowUpRight size={22} />
                </a>
              </div>

              <div className="menu-card-content">
                <h3>{category.title}</h3>
                <p>{category.description}</p>

                <a href="#contact" className="menu-card-link">
                  Explore {category.title}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="menu-bottom">
          <span />
          <p>FOOD · DRINKS · EXPERIENCES</p>
          <span />
        </div>
      </div>
    </section>
  );
}

export default MenuPreview;

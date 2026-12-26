
import { useEffect, useState } from "react";
import { ArrowUpRight, Utensils, RefreshCw } from "lucide-react";

import { getMenuItems } from "../../services/menuApi";
import "./MenuPreview.css";

const categories = [
  {
    number: "01",
    title: "Food",
    category: "Food",
    description:
      "Discover delicious dishes prepared to make every visit memorable.",
    image: "./images/menupreview01.png",
  },
  {
    number: "02",
    title: "Drinks",
    category: "Drink",
    description:
      "Explore refreshing beverages and drinks for every occasion.",
    image: "./images/menupreview02.png",
  },
  {
    number: "03",
    title: "Packages",
    category: "Package",
    description:
      "Explore special dining options for gatherings and celebrations.",
    image: "./images/menupreview03.png",
  },
];

const filters = [
  { label: "All", value: "All" },
  { label: "Food", value: "Food" },
  { label: "Drinks", value: "Drink" },
  { label: "Packages", value: "Package" },
];

function MenuPreview() {
  const [menuItems, setMenuItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMenuItems();

      const items = response.menuItems || [];

      setMenuItems(items.filter((item) => item.isAvailable));
    } catch (err) {
      console.error("Menu fetching error:", err);
      setError("Unable to load our menu. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter(
          (item) => item.category === activeCategory
        );

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NP").format(Number(price));

  const handleCategoryClick = (category) => {
    setActiveCategory(category);

    document
      .getElementById("menu-items")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="menu-section" id="menu">
      <div className="menu-container">

        {/* Menu introduction */}
        <div className="menu-heading">
          <div>
            <span className="section-eyebrow">
              DISCOVER OUR MENU
            </span>

            <h2>
              A Taste of <span>The Jungle.</span>
            </h2>
          </div>

          <p>
            Good food and refreshing drinks come together
            to create moments worth remembering.
          </p>
        </div>

        {/* Category preview cards */}
        <div className="menu-grid">
          {categories.map((category) => {
            const count = menuItems.filter(
              (item) => item.category === category.category
            ).length;

            return (
              <article className="menu-card" key={category.number}>
                <div className="menu-card-image">
                  <img
                    src={category.image}
                    alt={category.title}
                  />

                  <span className="menu-number">
                    {category.number}
                  </span>

                  <button
                    className="menu-card-arrow"
                    aria-label={`Explore ${category.title}`}
                    onClick={() =>
                      handleCategoryClick(category.category)
                    }
                  >
                    <ArrowUpRight size={22} />
                  </button>
                </div>

                <div className="menu-card-content">
                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <span className="menu-item-count">
                    {loading
                      ? "Loading..."
                      : `${count} available ${count === 1 ? "item" : "items"}`}
                  </span>

                  <button
                    className="menu-card-link"
                    onClick={() =>
                      handleCategoryClick(category.category)
                    }
                  >
                    Explore {category.title}
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* <div className="menu-bottom">
          <span />
          <p>FOOD · DRINKS · EXPERIENCES</p>
          <span />
        </div> */}

        {/* Actual menu items */}
        <div className="menu-items-section" id="menu-items">

          <div className="menu-items-heading">
            <span className="section-eyebrow">
              FROM OUR KITCHEN
            </span>

            <h2>
              Explore Our <span>Specialties.</span>
            </h2>

            <p>
              Freshly prepared favorites and refreshing
              selections, made for every occasion.
            </p>
          </div>

          {/* Category filters */}
          <div className="menu-filters">
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={
                  activeCategory === filter.value
                    ? "menu-filter active"
                    : "menu-filter"
                }
                onClick={() =>
                  setActiveCategory(filter.value)
                }
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div className="menu-state">
              <RefreshCw className="menu-loading-icon" size={25} />
              <p>Preparing our menu...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="menu-state menu-error">
              <p>{error}</p>

              <button onClick={fetchMenuItems}>
                Try Again
              </button>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && filteredItems.length === 0 && (
            <div className="menu-state">
              <Utensils size={32} />
              <h3>Coming Soon</h3>
              <p>
                We are preparing something delicious.
                Please check back soon.
              </p>
            </div>
          )}

          {/* Menu item cards */}
          {!loading && !error && filteredItems.length > 0 && (
            <div className="menu-items-grid">
              {filteredItems.map((item) => (
                <article className="menu-item-card" key={item._id}>
                  <div className="menu-item-image">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="menu-image-placeholder">
                        <Utensils size={35} />
                      </div>
                    )}

                    <span className="menu-item-category">
                      {item.category === "Drink"
                        ? "Drinks"
                        : item.category}
                    </span>
                  </div>

                  <div className="menu-item-content">
                    <h3>{item.name}</h3>

                    <p>{item.description}</p>

                    <div className="menu-item-footer">
                      <span className="menu-item-price">
                        Rs. {formatPrice(item.price)}
                      </span>

                      <span className="menu-available">
                        Available
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

export default MenuPreview;

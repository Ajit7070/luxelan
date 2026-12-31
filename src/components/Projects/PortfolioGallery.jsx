"use client";

const images = {
  living: "/assets/images/projects/img1.JPG",
  kitchen: "/assets/images/projects/kitchen.jpg",
  bedroom: "/assets/images/projects/img2.jpg",
  bathroom: "/assets/images/projects/bathroom.jpg",
  dining: "/assets/images/projects/dining.jpg",
  detail: "/assets/images/projects/img7.JPG",
  interior: "/assets/images/projects/project-05.jpg",
  architecture: "/assets/images/projects/img8.jpg",
};

const galleryItems = [
  {
    type: "image",
    image: images.living,
    title: "The Art of Living",
    category: "RESIDENTIAL INTERIORS",
    size: "tall",
  },
  {
    type: "image",
    image: images.kitchen,
    title: "Modern Elegance",
    category: "KITCHEN DESIGN",
    size: "medium",
  },
  {
    type: "text",
    eyebrow: "THE LUXÉLAN PHILOSOPHY",
    title: "Excellence begins with intention.",
    description:
      "We believe great spaces are born from thoughtful ideas, shaped by collective expertise and brought to life through a shared pursuit of excellence.",
    size: "small",
  },
  {
    type: "image",
    image: images.bedroom,
    title: "A Quiet Retreat",
    category: "BEDROOM INTERIORS",
    size: "tall",
  },
  {
    type: "image",
    image: images.bathroom,
    title: "Beyond Ordinary",
    category: "BATHROOM DESIGN",
    size: "medium",
  },
  {
    type: "image",
    image: images.dining,
    title: "Timeless Together",
    category: "DINING SPACES",
    size: "tall",
  },
  {
    type: "text",
    eyebrow: "THE LUXÉLAN APPROACH",
    title: "Inspired by your vision. Defined by thoughtful design.",
    description:
      "From the larger design vision to the smallest finishing touch, every element has a purpose.",
  },
  {
    type: "image",
    image: images.detail,
    title: "Details That Matter",
    category: "INTERIOR DETAILS",
    size: "medium",
  },
  {
    type: "image",
    image: images.interior,
    title: "A Sense of Harmony",
    category: "CONTEMPORARY LIVING",
    size: "tall",
  },
  {
    type: "image",
    image: images.architecture,
    title: "Form & Function",
    category: "ARCHITECTURAL DETAILS",
    size: "medium",
  },
];

export default function PortfolioGallery() {
  return (
    <section className="lux-portfolio" id="portfolio-gallery">
      {/* SECTION INTRO */}
      <div className="lux-portfolio-heading">
        <div>
          <span className="lux-portfolio-eyebrow">THE LUXÉLAN PERSPECTIVE</span>

          <h2>
            Selected <em>Spaces.</em>
          </h2>
          {/* <h2 className="portfolio-main-title">
            SPACES. STORIES. <em>EXPERIENCES.</em>
          </h2> */}
        </div>

        <p>
          An insight into our design philosophy, where creativity, craftsmanship
          and functionality find their perfect balance.
        </p>
      </div>

      {/* MASONRY GRID */}
      <div className="lux-masonry">
        {galleryItems.map((item, index) => (
          <article
            className={`lux-masonry-item ${
              item.type === "text"
                ? `lux-masonry-text ${item.size}`
                : `lux-masonry-image ${item.size}`
            }`}
            key={index}
          >
            {item.type === "image" ? (
              <div className="lux-gallery-card">
                <img src={item.image} alt={item.title} loading="lazy" />

                <div className="lux-gallery-overlay">
                  <div>
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>

                  <span className="lux-gallery-arrow">↗</span>
                </div>
              </div>
            ) : (
              <div className="lux-editorial-card">
                <span className="lux-editorial-eyebrow">{item.eyebrow}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="lux-editorial-line" />
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

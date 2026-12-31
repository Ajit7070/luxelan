"use client";

import { useEffect, useState } from "react";

const walkthroughVideos = [
  {
    image: "/customer-assets/images/atlier.jpeg",
    title: "Atelier Greens",
    video: "https://www.youtube.com/embed/dFkQBiOd-7I",
  },
  {
    image: "/customer-assets/images/10bkc.jpeg",
    title: "Ten BKC",
    video: "https://www.youtube.com/embed/HejnPG-v0TY",
  },
  {
    image: "/customer-assets/images/9PBR.jpeg",
    title: "9PBR",
    video: "https://www.youtube.com/embed/OsPv7m6bKWo",
  },
];

export default function CustomerPortfolio() {
  const [activeTab, setActiveTab] = useState("clearsight");
  const [activeVideo, setActiveVideo] = useState("");

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveVideo("");
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const openVideo = (video) => {
    setActiveVideo(`${video}?autoplay=1`);
  };

  return (
    <main className="customer-portfolio">
      {/* TOP LOGO BAR */}
      <div className="customer-portfolio-header">
        <a href="/customer" aria-label="Luxélan Customer Home">
          <img src="/customer-assets/images/logo.png" alt="Luxélan" />
        </a>
      </div>

      <section className="customer-portfolio-section">
        {/* TABS */}
        <div className="customer-portfolio-tabs">
          <button
            className={activeTab === "clearsight" ? "active" : ""}
            onClick={() => setActiveTab("clearsight")}
          >
            Clear Sight
          </button>

          <button
            className={activeTab === "explore" ? "active" : ""}
            onClick={() => setActiveTab("explore")}
          >
            Explore Luxélan
          </button>
        </div>

        {/* CLEAR SIGHT */}
        {activeTab === "clearsight" && (
          <div className="customer-tab-content">
            <h2 className="customer-portfolio-heading">ClearSight</h2>

            <div className="customer-portfolio-grid two-column">
              {/* PRESENTATION */}
              <div className="customer-portfolio-card">
                <img
                  src="/customer-assets/images/1_old.jpg"
                  alt="ClearSight Presentation"
                />

                <div className="customer-portfolio-card-content">
                  <h3>Presentation</h3>

                  <a
                    href="/customer-assets/documents/ppt.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="customer-portfolio-btn"
                  >
                    View PPT <span>→</span>
                  </a>
                </div>
              </div>

              {/* CLEAR SIGHT VIDEO */}
              <div className="customer-portfolio-card customer-video-card pending-video">
                <img
                  src="/customer-assets/images/living3_old.jpg"
                  alt="ClearSight Video"
                />

                <div className="customer-play-btn">▶</div>

                <div className="customer-portfolio-card-content">
                  <h3>Video (Needs to be updated)</h3>
                </div>
              </div>
            </div>

            {/* WALKTHROUGH */}
            <h2 className="customer-portfolio-heading walkthrough-heading">
              Walkthrough
            </h2>

            <div className="customer-portfolio-grid three-column">
              {walkthroughVideos.map((item) => (
                <button
                  type="button"
                  className="customer-portfolio-card customer-video-card"
                  key={item.title}
                  onClick={() => openVideo(item.video)}
                >
                  <img src={item.image} alt={item.title} />

                  <div className="customer-play-btn">▶</div>

                  <div className="customer-portfolio-card-content">
                    <h3>{item.title}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* EXPLORE LUXÉLAN */}
        {activeTab === "explore" && (
          <div className="customer-tab-content">
            <h2 className="customer-portfolio-heading">Explore Luxélan</h2>

            <div className="customer-portfolio-grid two-column">
              {/* COMPANY PROFILE */}
              <div className="customer-portfolio-card">
                <img
                  src="/customer-assets/images/intro2.JPG"
                  alt="Luxélan Company Profile"
                />

                <div className="customer-portfolio-card-content">
                  <h3>Company Profile</h3>

                  <a
                    href="/customer-assets/documents/company-profile.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="customer-portfolio-btn"
                  >
                    View Profile <span>→</span>
                  </a>
                </div>
              </div>

              {/* LUXELAN WAY */}
              <button
                type="button"
                className="customer-portfolio-card customer-video-card"
                onClick={() =>
                  openVideo("https://www.youtube.com/embed/oyxIWCjZvHo")
                }
              >
                <img
                  src="/customer-assets/images/living3_old.jpg"
                  alt="Luxélan Way"
                />

                <div className="customer-play-btn">▶</div>

                <div className="customer-portfolio-card-content">
                  <h3>Luxélan Way</h3>
                </div>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* VIDEO MODAL */}
      {activeVideo && (
        <div
          className="customer-video-modal"
          onClick={() => setActiveVideo("")}
        >
          <div
            className="customer-video-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="customer-video-close"
              onClick={() => setActiveVideo("")}
              aria-label="Close video"
            >
              ×
            </button>

            <iframe
              src={activeVideo}
              title="Luxélan Video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </main>
  );
}

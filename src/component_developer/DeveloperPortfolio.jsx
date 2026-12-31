"use client";

import { useEffect, useState } from "react";

const walkthroughVideos = [
  {
    image: "/developer-assets/images/atlier.jpeg",
    title: "Atelier Greens",
    video: "https://www.youtube.com/embed/dFkQBiOd-7I",
  },
  {
    image: "/developer-assets/images/10bkc.jpeg",
    title: "Ten BKC",
    video: "https://www.youtube.com/embed/HejnPG-v0TY",
  },
  {
    image: "/developer-assets/images/9PBR.jpeg",
    title: "9PBR",
    video: "https://www.youtube.com/embed/OsPv7m6bKWo",
  },
];

export default function DeveloperPortfolio() {
  const [activeTab, setActiveTab] = useState("clearsight");
  const [activeVideo, setActiveVideo] = useState("");

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setActiveVideo("");
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const openVideo = (video) => setActiveVideo(`${video}?autoplay=1`);

  return (
    <main className="developer-portfolio">
      <div className="developer-portfolio-header">
        <a href="/developer" aria-label="Luxélan Developer Home">
          <img src="/developer-assets/images/logo.png" alt="Luxélan" />
        </a>
      </div>

      <section className="developer-portfolio-section">
        <div className="developer-portfolio-tabs">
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

        {activeTab === "clearsight" && (
          <div className="developer-tab-content">
            <h2 className="developer-portfolio-heading">ClearSight</h2>
            <div className="developer-portfolio-grid two-column">
              <div className="developer-portfolio-card">
                <img
                  src="/developer-assets/images/1_old.jpg"
                  alt="ClearSight Presentation"
                />
                <div className="developer-portfolio-card-content">
                  <h3>Presentation</h3>
                  <a
                    href="/developer-assets/documents/ClearSight-Developer-PPT-V2.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="developer-portfolio-btn"
                  >
                    View PPT <span>→</span>
                  </a>
                </div>
              </div>

              {/* CLEAR SIGHT VIDEO */}
              <button
                type="button"
                className="developer-portfolio-card developer-video-card"
                onClick={() =>
                  openVideo("https://www.youtube.com/embed/DDx8ASMfeKo")
                }
              >
                <img
                  src="/developer-assets/images/living3_old.jpg"
                  alt="ClearSight Video"
                />

                <div className="developer-play-btn">▶</div>

                <div className="developer-portfolio-card-content">
                  <h3>Video</h3>
                </div>
              </button>
            </div>

            <h2 className="developer-portfolio-heading walkthrough-heading">
              Walkthrough
            </h2>
            <div className="developer-portfolio-grid three-column">
              {walkthroughVideos.map((item) => (
                <button
                  type="button"
                  className="developer-portfolio-card developer-video-card"
                  key={item.title}
                  onClick={() => openVideo(item.video)}
                >
                  <img src={item.image} alt={item.title} />
                  <div className="developer-play-btn">▶</div>
                  <div className="developer-portfolio-card-content">
                    <h3>{item.title}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "explore" && (
          <div className="developer-tab-content">
            <h2 className="developer-portfolio-heading">Explore Luxélan</h2>
            <div className="developer-portfolio-grid two-column">
              <div className="developer-portfolio-card">
                <img
                  src="/developer-assets/images/intro2.JPG"
                  alt="Luxélan Company Profile"
                />
                <div className="developer-portfolio-card-content">
                  <h3>Company Profile</h3>
                  <a
                    href="/developer-assets/documents/company-profile.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="developer-portfolio-btn"
                  >
                    View Profile <span>→</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                className="developer-portfolio-card developer-video-card"
                onClick={() =>
                  openVideo("https://www.youtube.com/embed/oyxIWCjZvHo")
                }
              >
                <img
                  src="/developer-assets/images/living3_old.jpg"
                  alt="Luxélan Way"
                />
                <div className="developer-play-btn">▶</div>
                <div className="developer-portfolio-card-content">
                  <h3>Luxélan Way</h3>
                </div>
              </button>
            </div>
          </div>
        )}
      </section>

      {activeVideo && (
        <div
          className="developer-video-modal"
          onClick={() => setActiveVideo("")}
        >
          <div
            className="developer-video-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="developer-video-close"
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

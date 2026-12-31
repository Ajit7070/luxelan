"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DeveloperHome() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && (
        <div className="developer-preloader">
          <div className="developer-loader-content">
            <img src="/developer-assets/images/logo.png" alt="Luxélan" />
            <div className="developer-loading-line">
              <span />
            </div>
          </div>
        </div>
      )}

      <main className="developer-home">
        <div className="developer-home-overlay" />
        <div className="developer-home-content">
          <div className="developer-home-logo">
            <img src="/developer-assets/images/logo.png" alt="Luxélan Logo" />
          </div>

          <div className="developer-stats-wrapper">
            <div className="developer-stat-box">
              <h2 className="developer-stat-number">50+</h2>
              <p>
                Years of Cumulative
                <br />
                Experience
              </p>
            </div>
            <div className="developer-stat-box">
              <h2 className="developer-stat-number">60+</h2>
              <p>
                Ongoing
                <br />
                Projects
              </p>
            </div>
            <div className="developer-stat-box">
              <h2>
                Mumbai, Hyderabad
                <br />& Pune
              </h2>
              <p>
                Active
                <br />
                Market
              </p>
            </div>
            <div className="developer-stat-box">
              <h2>
                ERP
                <br />
                Backed
              </h2>
              <p>
                Digital Project
                <br />
                Tracking
              </p>
            </div>
          </div>

          <h1 className="developer-main-heading">
            India's First Digitally Integrated
            <br />
            End-To-End Luxury Home Interior Solutions.
          </h1>

          <Link href="/developer/portfolio" className="developer-view-btn">
            VIEW MORE
          </Link>
        </div>
      </main>

      <a
        href="tel:+919226579361"
        className="developer-floating-call"
        aria-label="Call Luxélan"
      >
        <span>☎</span>
      </a>
    </>
  );
}

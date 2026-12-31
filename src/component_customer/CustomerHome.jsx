"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CustomerHome() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* PRELOADER */}
      {loading && (
        <div className="customer-preloader">
          <div className="customer-loader-content">
            <img src="/customer-assets/images/logo.png" alt="Luxélan" />
            <div className="customer-loading-line">
              <span />
            </div>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <main className="customer-home">
        <div className="customer-home-overlay" />

        <div className="customer-home-content">
          {/* LOGO */}
          <div className="customer-home-logo">
            <img src="/customer-assets/images/logo.png" alt="Luxélan Logo" />
          </div>

          {/* STATS */}
          <div className="customer-stats-wrapper">
            <div className="customer-stat-box">
              <h2 className="customer-stat-number">50+</h2>
              <p>
                Years of Cumulative
                <br />
                Experience
              </p>
            </div>

            <div className="customer-stat-box">
              <h2 className="customer-stat-number">60+</h2>
              <p>
                Ongoing
                <br />
                Projects
              </p>
            </div>

            <div className="customer-stat-box">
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

            <div className="customer-stat-box">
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

          {/* MAIN HEADING */}
          <h1 className="customer-main-heading">
            India's First Digitally Integrated
            <br />
            End-To-End Luxury Home Interior Solutions.
          </h1>

          {/* VIEW MORE */}
          <Link href="/customer/portfolio" className="customer-view-btn">
            VIEW MORE
          </Link>
        </div>
      </main>

      {/* FLOATING CALL BUTTON */}
      <a
        href="tel:+919226579361"
        className="customer-floating-call"
        aria-label="Call Luxélan"
      >
        <span>☎</span>
      </a>
    </>
  );
}

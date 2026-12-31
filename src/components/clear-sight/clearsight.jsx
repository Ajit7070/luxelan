"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/hooks/useGsap";

// =====================================
// CLEAR SIGHT - QUESTIONS & ANSWERS
// =====================================

const clearSightQuestions = [
  {
    number: "01",
    question: "CAN I COMBINE?",
    answer: "Explore the possibilities of joining spaces or apartments.",
  },
  {
    number: "02",
    question: "CAN I RECONFIGURE?",
    answer: "Understand potential layout changes and spatial possibilities.",
  },
  {
    number: "03",
    question: "CAN I VISUALISE?",
    answer: "Explore furniture placement, movement and functionality.",
  },
  {
    number: "04",
    question: "CAN I PERSONALISE?",
    answer: "Preview moods, materials and design directions.",
  },
];

const clearSightAudiences = [
  {
    title: "HOME BUYERS",
    eyebrow: "FOR YOUR FUTURE HOME",
    description:
      "See the possibilities within your future home and make more informed design decisions before booking or possession.",
    image: "/assets/images/clearsight/home-buyers.jpg",
    imageAlt: "Luxury apartment interior with a panoramic city view",
    caption: "SEE BEYOND THE FLOOR PLAN",
  },
  {
    title: "DEVELOPERS",
    eyebrow: "FOR YOUR PROPERTY",
    description:
      "Help prospective buyers visualise the potential of your properties and make the buying conversation more meaningful.",
    image: "/assets/images/clearsight/developers.jpeg",
    imageAlt: "Contemporary luxury residential apartment building",
    caption: "SHOW WHAT YOUR PROPERTY CAN BECOME",
  },
  {
    title: "CHANNEL PARTNERS",
    eyebrow: "FOR BETTER CONVERSATIONS",
    description:
      "Give your clients a design perspective that helps them understand the possibilities of a property they're considering.",
    image: "/assets/images/clearsight/channel-partners.jpeg",
    imageAlt: "Property consultant discussing an apartment plan with clients",
    caption: "MAKE EVERY PROPERTY CONVERSATION COUNT",
  },
];

export default function ClearSight() {
  const heroRef = useRef(null);
  const statementRef = useRef(null);
  const insightRef = useRef(null);
  const numbersRef = useRef(null);
  const questionsRef = useRef(null);
  const processRef = useRef(null);
  const audiencesRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const statement = statementRef.current;
    const insight = insightRef.current;
    const numbers = numbersRef.current;

    if (!hero) return;

    const ctx = gsap.context(() => {
      // HERO ANIMATION
      gsap.from(".clearsight-hero-content > *", {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        delay: 0.2,
        ease: "power2.out",
      });

      // STATEMENT ANIMATION
      if (statement) {
        gsap.from(".clearsight-statement-heading", {
          y: 55,
          opacity: 0,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statement,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      // INSIGHT SECTION ANIMATION
      if (insight) {
        gsap.from(".clearsight-insight-content > *", {
          y: 35,
          opacity: 0,
          duration: 1.1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: insight,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      }

      // NUMBERS SECTION ANIMATION
      if (numbers) {
        const statItems = gsap.utils.toArray(".clearsight-stat-item", numbers);

        gsap.from(statItems, {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: numbers,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // 45% COUNTER
        const firstCounter = { value: 0 };

        gsap.to(firstCounter, {
          value: 45,
          duration: 2,
          ease: "power2.out",
          snap: { value: 1 },
          scrollTrigger: {
            trigger: numbers,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
          onUpdate: () => {
            const element = numbers.querySelector(".clearsight-counter-one");

            if (element) {
              element.textContent = `${Math.round(firstCounter.value)}%`;
            }
          },
        });

        // 75–80% COUNTER
        const secondCounter = { value: 0 };

        gsap.to(secondCounter, {
          value: 1,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: numbers,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
          onUpdate: () => {
            const element = numbers.querySelector(".clearsight-counter-two");

            if (element) {
              const lower = Math.round(secondCounter.value * 75);
              const upper = Math.round(secondCounter.value * 80);

              if (element) {
                element.textContent = `${lower}–${upper}%`;
              }
            }
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // =====================================
  // QUESTIONS - PINNED HORIZONTAL SCROLL
  // =====================================

  useEffect(() => {
    const section = questionsRef.current;
    const track = section?.querySelector(".clearsight-questions-track");

    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Reset track position before calculating
      gsap.set(track, { x: 0 });

      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const horizontalTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",

        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        horizontalTween.scrollTrigger?.kill();
        horizontalTween.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  // =====================================
  // CLEAR SIGHT PROCESS ANIMATION
  // =====================================

  useEffect(() => {
    const section = processRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".clearsight-process-heading > *", {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".clearsight-process-step", {
        y: 55,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".clearsight-process-steps",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".clearsight-process-progress", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.8,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: ".clearsight-process-steps",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // =====================================
  // WHO IS CLEARSIGHT FOR?
  // PINNED HORIZONTAL IMAGE SCROLL
  // =====================================

  useEffect(() => {
    const section = audiencesRef.current;
    const track = section?.querySelector(".clearsight-audience-track");

    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.set(track, { x: 0 });

      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const horizontalTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",

        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        horizontalTween.scrollTrigger?.kill();
        horizontalTween.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <main className="clearsight-page">
      {/* HERO SECTION */}
      <section className="clearsight-hero" ref={heroRef}>
        <video
          className="clearsight-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/assets/videos/Comp-3.mp4" type="video/mp4" />
        </video>

        <div className="clearsight-hero-overlay" />

        <div className="clearsight-hero-content">
          {/* <h1>
            ClearSight
            <br />
            by Luxélan
          </h1>

          <a href="#clearsight-content" className="process-banner-link">
            DISCOVER CLEAR SIGHT <span>↓</span>
          </a> */}
        </div>
      </section>

      {/* BRAND STATEMENT SECTION */}
      <section className="clearsight-statement-section" ref={statementRef}>
        <div className="clearsight-statement-inner">
          <h2 className="clearsight-statement-heading">
            DON'T JUST SEE THE PROPERTY.
            <br />
            SEE WHAT YOU CAN MAKE OF IT
          </h2>
        </div>
      </section>

      {/* THE INSIGHT SECTION */}
      <section
        className="clearsight-insight-section"
        ref={insightRef}
        id="clearsight-content"
      >
        <div className="clearsight-insight-content">
          <span className="clearsight-insight-eyebrow">THE INSIGHT</span>

          <h2 className="clearsight-insight-heading">
            <span className="insight-line">
              A PROPERTY IS MEASURED IN SQUARE FEET.
            </span>

            <span className="insight-line">
              A HOME IS EXPERIENCED IN <span>POSSIBILITIES.</span>
            </span>
          </h2>

          <div className="clearsight-insight-body">
            <p className="clearsight-insight-intro">
              Two homes with similar dimensions can offer very different living
              experiences.
            </p>

            <p>
              A wall may change the way a room flows. A thoughtful furniture
              layout can unlock more usable space. Two adjoining apartments
              could open up an entirely different configuration.
            </p>

            <p className="clearsight-insight-closing">
              The question isn't only what you're buying. It's what the space
              can become.
            </p>
          </div>
        </div>
      </section>

      {/* THE NUMBERS BEHIND THE DECISION */}
      <section className="clearsight-numbers-section" ref={numbersRef}>
        <div className="clearsight-numbers-inner">
          <span className="clearsight-numbers-eyebrow">
            THE NUMBERS BEHIND THE DECISION
          </span>

          {/* FIRST STATISTIC */}
          <div className="clearsight-stat-item">
            <div className="clearsight-stat-number clearsight-counter-one">
              0%
            </div>

            <h3>Homebuyers</h3>

            <p>
              Consider property size and layout among their key purchase
              factors.
            </p>

            <span className="clearsight-stat-source">
              Knight Frank, Banking on Bricks 2024
            </span>
          </div>

          {/* SECOND STATISTIC */}
          <div className="clearsight-stat-item">
            <div className="clearsight-stat-number clearsight-counter-two">
              0–0%
            </div>

            <h3>Survey respondents</h3>

            <p>
              Emphasised unit size and layout, along with social infrastructure
              and connectivity, as important considerations.
            </p>

            <span className="clearsight-stat-source">
              Colliers, Homebuying Sentiment Survey 2026
            </span>
          </div>
        </div>
      </section>

      {/* =====================================
          QUESTIONS & ANSWERS - HORIZONTAL SCROLL
      ===================================== */}

      <section className="clearsight-questions-section" ref={questionsRef}>
        {/* GRID BACKGROUND */}
        <div className="clearsight-questions-grid" />

        {/* SECTION HEADING */}
        <div className="clearsight-questions-heading">
          <span>DISCOVER THE POSSIBILITIES</span>

          <h2>
            WHAT CAN YOU <em>ENVISION?</em>
          </h2>
        </div>

        {/* HORIZONTAL TRACK */}
        <div className="clearsight-questions-track">
          {clearSightQuestions.map((item) => (
            <article className="clearsight-question-slide" key={item.number}>
              {/* LEFT - QUESTION */}
              <div className="clearsight-question-content">
                <span className="clearsight-question-label">
                  THE POSSIBILITIES
                </span>

                <h3>{item.question}</h3>

                <span className="clearsight-question-line" />
              </div>

              {/* RIGHT - ANSWER */}
              <div className="clearsight-answer-content">
                <span className="clearsight-answer-label">
                  YOUR SPACE. YOUR CHOICE.
                </span>

                <p>{item.answer}</p>

                {/* SLIDE NUMBER */}
                <div className="clearsight-question-number">
                  <span>{item.number}</span>

                  <span className="clearsight-question-number-line" />

                  <span>04</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================
    THE CLEARSIGHT PROCESS
===================================== */}

      <section className="clearsight-process-section" ref={processRef}>
        <div className="clearsight-process-grid" />

        {/* BACKGROUND AMBIENT GLOW */}
        <div className="clearsight-process-glow" />

        {/* SECTION HEADING */}
        <div className="clearsight-process-heading">
          <span className="clearsight-process-eyebrow">
            THE CLEARSIGHT DIFFERENCE
          </span>

          <h2>
            FROM PROPERTY PLAN
            <br />
            TO <em>PERSONAL PERSPECTIVE.</em>
          </h2>

          <p>A more informed way to look at your future home.</p>
        </div>

        {/* PROCESS STEPS */}
        <div className="clearsight-process-steps">
          <div className="clearsight-process-track">
            <span className="clearsight-process-progress" />
          </div>

          {/* STEP 01 */}
          <article className="clearsight-process-step">
            <div className="clearsight-process-step-top">
              <span className="clearsight-process-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <rect
                    x="13"
                    y="8"
                    width="38"
                    height="48"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M21 19H43M21 26H43M21 33H35"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M21 43H29V50H21V43Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M34 43H43V50H34V43Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </span>
            </div>

            <span className="clearsight-process-stage">THE FOUNDATION</span>

            <h3>UNDERSTAND</h3>

            <p>Review your property's existing layout.</p>

            <span className="clearsight-process-bottom-line" />
          </article>

          {/* STEP 02 */}
          <article className="clearsight-process-step">
            <div className="clearsight-process-step-top">
              <span className="clearsight-process-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <path
                    d="M10 48L25 33L36 44L53 20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M39 20H53V34"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="25"
                    cy="33"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <circle cx="10" cy="48" r="2" fill="currentColor" />
                  <circle cx="53" cy="20" r="2" fill="currentColor" />
                </svg>
              </span>
            </div>

            <span className="clearsight-process-stage">THE EXPLORATION</span>

            <h3>EXPLORE</h3>

            <p>Identify potential spatial and design possibilities.</p>

            <span className="clearsight-process-bottom-line" />
          </article>

          {/* STEP 03 */}
          <article className="clearsight-process-step">
            <div className="clearsight-process-step-top">
              <span className="clearsight-process-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <path
                    d="M9 17H55V49H9V17Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M9 29H55M26 17V49M42 29V49"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M14 23H21M31 23H36M14 39H21"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="47"
                    cy="39"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                </svg>
              </span>
            </div>

            <span className="clearsight-process-stage">THE VISUALISATION</span>

            <h3>VISUALISE</h3>

            <p>See layouts, furniture planning and design directions.</p>

            <span className="clearsight-process-bottom-line" />
          </article>

          {/* STEP 04 */}
          <article className="clearsight-process-step">
            <div className="clearsight-process-step-top">
              <span className="clearsight-process-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <path
                    d="M8 29L32 10L56 29"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 26V53H50V26"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M24 53V37H40V53"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M19 32H24M40 32H45"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </div>

            <span className="clearsight-process-stage">THE PERSPECTIVE</span>

            <h3>ENVISION</h3>

            <p>Get a clearer picture of how the space could work for you.</p>

            <span className="clearsight-process-bottom-line" />
          </article>
        </div>

        {/* CLOSING STATEMENT */}
        <div className="clearsight-process-footer">
          <span />
          <p>
            SEE THE SPACE. UNDERSTAND THE POSSIBILITIES.
            <strong> ENVISION THE DIFFERENCE.</strong>
          </p>
          <span />
        </div>
      </section>

      {/* =====================================
          WHO IS CLEARSIGHT FOR?
          HORIZONTAL IMAGE SCROLLER
      ===================================== */}

      <section className="clearsight-audience-section" ref={audiencesRef}>
        <div className="clearsight-audience-grid" />
        <div className="clearsight-audience-glow" />

        {/* FIXED SECTION HEADING */}
        <div className="clearsight-audience-heading">
          <span>DESIGNED AROUND YOUR PERSPECTIVE</span>

          <h2>
            WHO IS <em>CLEARSIGHT</em> FOR?
          </h2>

          <p>
            One perspective. Different possibilities. A clearer way to
            understand every property.
          </p>
        </div>

        {/* HORIZONTAL SLIDE TRACK */}
        <div className="clearsight-audience-track">
          {clearSightAudiences.map((item, index) => (
            <article className="clearsight-audience-slide" key={item.title}>
              {/* LEFT IMAGE */}
              <div className="clearsight-audience-image-wrap">
                <div className="clearsight-audience-image">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                </div>

                <span className="clearsight-audience-image-caption">
                  {item.caption}
                </span>

                <span className="clearsight-audience-image-accent" />
              </div>

              {/* RIGHT CONTENT */}
              <div className="clearsight-audience-content">
                <span className="clearsight-audience-eyebrow">
                  {item.eyebrow}
                </span>

                <h3>{item.title}</h3>

                <span className="clearsight-audience-line" />

                <p>{item.description}</p>

                <div className="clearsight-audience-indicator">
                  <span>{String(index + 1).padStart(2, "0")}</span>

                  <span className="clearsight-audience-indicator-line" />

                  <span>
                    {String(clearSightAudiences.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

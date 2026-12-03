"use client";

import { useState, type KeyboardEvent } from "react";
import { ResponsiveImage } from "./responsive-image";
import { ArrowRight } from "./icons";

const options = [
  {
    id: "200-portugal",
    tab: "Portugal",
    course: "200 hour Yoga Teacher Training",
    date: "2–23 May 2027",
    duration: "22 days",
    image: "hero-portugal" as const,
    alt: "Anandam Yoga School teacher training practice in Portugal",
  },
  {
    id: "200-germany",
    tab: "Germany",
    course: "200 hour Yoga Teacher Training",
    date: "29 July–18 August 2027",
    duration: "21 days",
    image: "hero-germany" as const,
    alt: "Anandam Yoga School teacher guiding students in Germany",
  },
  {
    id: "yin-germany",
    tab: "Yin Yoga",
    course: "50 hour Yin Yoga Training",
    date: "5–10 July 2027",
    duration: "6 days, Germany",
    image: "hero-yin" as const,
    alt: "Yin Yoga training with Anandam Yoga School",
  },
];

export function HeroSelector() {
  const [selected, setSelected] = useState(0);
  const option = options[selected];

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let next = selected;
    if (event.key === "ArrowRight") next = (selected + 1) % options.length;
    else if (event.key === "ArrowLeft") next = (selected - 1 + options.length) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`hero-tab-${options[next].id}`)?.focus();
  }

  return (
    <div className="hero-layout">
      <div className="hero-copy">
        <h1 id="hero-title">Live yoga.<br />Learn its roots.<br /><em>Teach with purpose.</em></h1>
        <p>Yoga Alliance-certified teacher trainings in Germany and Portugal, grounded in traditional practice and thoughtful guidance.</p>
        <div className="hero-actions">
          <a className="button" href="#courses">Find your training <ArrowRight /></a>
          <a className="quiet-link" href="#about">Discover Anandam</a>
        </div>
        <div className="hero-selector" aria-label="Featured upcoming trainings">
          <div className="hero-tabs" role="tablist" aria-label="Choose a featured training" onKeyDown={onKeyDown}>
            {options.map((item, index) => (
              <button
                key={item.id}
                id={`hero-tab-${item.id}`}
                type="button"
                role="tab"
                tabIndex={selected === index ? 0 : -1}
                aria-selected={selected === index}
                aria-controls="featured-training"
                className={selected === index ? "selected" : undefined}
                onClick={() => setSelected(index)}
              >
                {item.tab}
              </button>
            ))}
          </div>
          <div id="featured-training" className="hero-training" role="tabpanel" aria-labelledby={`hero-tab-${option.id}`}>
            <strong>{option.course}</strong>
            <span>{option.date} — {option.duration}</span>
          </div>
        </div>
      </div>
      <div className="hero-media">
        <ResponsiveImage key={option.image} name={option.image} alt={option.alt} sizes="(max-width: 900px) 100vw, 54vw" priority />
        <div className="hero-caption">
          <span>Traditional teachings</span>
          <span>International community</span>
        </div>
      </div>
    </div>
  );
}

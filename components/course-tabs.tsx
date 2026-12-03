"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { courses } from "@/lib/content";
import { ResponsiveImage } from "./responsive-image";
import { SelectCourseButton } from "./select-course-button";

const locations = ["Germany", "Portugal"] as const;
type Location = (typeof locations)[number];

export function CourseTabs() {
  const [location, setLocation] = useState<Location>("Germany");
  const visibleCourses = courses.filter((course) => course.location === location);

  useEffect(() => {
    function syncLocationFromUrl() {
      const requestedLocation = new URLSearchParams(window.location.search).get("location");
      setLocation(requestedLocation?.toLowerCase() === "portugal" ? "Portugal" : "Germany");
    }
    syncLocationFromUrl();
    window.addEventListener("popstate", syncLocationFromUrl);
    return () => window.removeEventListener("popstate", syncLocationFromUrl);
  }, []);

  function selectLocation(nextLocation: Location) {
    setLocation(nextLocation);
    const url = new URL(window.location.href);
    url.searchParams.set("location", nextLocation.toLowerCase());
    window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}${url.hash}`);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = locations.indexOf(location);
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % locations.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + locations.length) % locations.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = locations.length - 1;
    else return;
    event.preventDefault();
    selectLocation(locations[next]);
    document.getElementById(`course-tab-${locations[next].toLowerCase()}`)?.focus();
  }

  return (
    <div className="courses-browser">
      <div className="courses-heading">
        <div>
          <h2 id="courses-title">Choose your next training.</h2>
          <p>Certified programs for new teachers, experienced practitioners, and continued learning.</p>
        </div>
        <div className="course-tabs" role="tablist" aria-label="Course location" onKeyDown={onKeyDown}>
          {locations.map((item) => (
            <button
              key={item}
              id={`course-tab-${item.toLowerCase()}`}
              type="button"
              role="tab"
              tabIndex={location === item ? 0 : -1}
              aria-selected={location === item}
              aria-controls="course-results"
              className={location === item ? "selected" : undefined}
              onClick={() => selectLocation(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div id="course-results" className="course-grid" role="tabpanel" aria-labelledby={`course-tab-${location.toLowerCase()}`}>
        {visibleCourses.map((course) => (
          <article className="course-card" key={course.id}>
            <div className="course-image">
              <ResponsiveImage name={course.image as keyof typeof import("@/lib/images").images} alt={course.alt} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
              <span>{course.hours}</span>
            </div>
            <div className="course-content">
              <h3>{course.title}</h3>
              <p>{course.date}</p>
              <div className="course-bottom">
                <span>{course.duration}, {course.location}</span>
                <SelectCourseButton courseId={course.id} label="Enquire" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

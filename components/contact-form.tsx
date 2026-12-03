"use client";

import { FormEvent, useEffect, useState } from "react";
import { courses } from "@/lib/content";
import { ArrowRight } from "./icons";

export function ContactForm() {
  const [courseId, setCourseId] = useState("200-germany");
  const [status, setStatus] = useState("");

  useEffect(() => {
    function onSelect(event: Event) {
      const customEvent = event as CustomEvent<string>;
      setCourseId(customEvent.detail);
      setStatus(`Selected: ${courseLabel(customEvent.detail)}`);
    }
    window.addEventListener("anandam:select-course", onSelect);
    return () => window.removeEventListener("anandam:select-course", onSelect);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = `Training enquiry: ${courseLabel(courseId)}`;
    const body = `Hello Anandam Yoga School,\n\nI would like to know more about ${courseLabel(courseId)}.\n\nName: ${name}\nEmail: ${email}\n\n${message}`;
    setStatus("Your email app is opening with your enquiry ready to send.");
    window.location.href = `mailto:info@anandamyogaschool.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          <span>Name <span aria-hidden="true">*</span></span>
          <input name="name" type="text" autoComplete="name" required placeholder="Your name…" />
        </label>
        <label>
          <span>Email <span aria-hidden="true">*</span></span>
          <input name="email" type="email" autoComplete="email" required spellCheck={false} placeholder="you@example.com…" />
        </label>
      </div>
      <label>
        <span>I’m interested in</span>
        <select name="course" value={courseId} onChange={(event) => setCourseId(event.target.value)}>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>{course.hours} {course.title} — {course.location}</option>
          ))}
          <option value="retreat-india">Yoga Retreat — Rishikesh, India</option>
          <option value="retreat-germany">Yoga Retreat — Germany</option>
          <option value="general">General enquiry</option>
        </select>
      </label>
      <label>
        <span>Message <small>Optional</small></span>
        <textarea name="message" rows={2} placeholder="Tell us what you would like to know…" />
      </label>
      <div className="form-submit">
        <button className="button" type="submit">Send enquiry <ArrowRight /></button>
        <p>This opens your email app with the details filled in.</p>
      </div>
      <p className="form-status" aria-live="polite">{status}</p>
    </form>
  );
}

function courseLabel(id: string) {
  if (id === "retreat-india") return "Yoga Retreat in Rishikesh, India";
  if (id === "retreat-germany") return "Yoga Retreat in Germany";
  if (id === "general") return "General enquiry";
  const course = courses.find((item) => item.id === id);
  return course ? `${course.hours} ${course.title} in ${course.location}` : "Yoga teacher training";
}

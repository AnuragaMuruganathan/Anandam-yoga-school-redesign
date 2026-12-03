"use client";

import { ArrowUpRight } from "./icons";

type SelectCourseButtonProps = {
  courseId: string;
  label?: string;
  className?: string;
};

export function SelectCourseButton({ courseId, label = "Select course", className = "text-link" }: SelectCourseButtonProps) {
  function selectCourse() {
    window.dispatchEvent(new CustomEvent("anandam:select-course", { detail: courseId }));
  }

  return (
    <a href="#contact" className={className} onClick={selectCourse}>
      <span>{label}</span>
      <ArrowUpRight />
    </a>
  );
}

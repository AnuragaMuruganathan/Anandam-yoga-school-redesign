"use client";

import { useEffect, useState } from "react";
import { navigation } from "@/lib/content";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./icons";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    function onScroll() {
      const sections = navigation
        .map((item) => document.getElementById(item.href.slice(1)))
        .filter((section): section is HTMLElement => Boolean(section));
      const current = sections.reduce((currentId, section) => {
        return section.getBoundingClientRect().top <= 150 ? section.id : currentId;
      }, "home");
      setActive(current);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onResize() {
      if (window.innerWidth > 1080) setOpen(false);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Anandam Yoga School home" onClick={() => setOpen(false)}>
        <img src="/images/logo.png" width="512" height="430" alt="Anandam Yoga School" />
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href} className={active === item.href.slice(1) ? "active" : undefined} aria-current={active === item.href.slice(1) ? "location" : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="button header-cta" href="#contact">
        Book now
        <ArrowUpRight />
      </a>
      <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span>{item.label}</span>
              <ArrowUpRight />
            </a>
          ))}
          <a href="#contact" className="button" onClick={() => setOpen(false)}>Book now</a>
        </nav>
      )}
    </header>
  );
}

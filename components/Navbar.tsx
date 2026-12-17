"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { event } from "@/lib/event";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label={`${event.organiser} home`}>
          <Image src="/kes-logo.png" alt="" width={44} height={45} priority className="brand-logo" />
          <span className="brand-text">
            <span className="brand-title">{event.organiser}</span>
            <span className="brand-sub">Estd {event.established}</span>
          </span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#event">Event Info</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href={event.links.register} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-sm">
          Register Now
        </a>
      </div>
    </header>
  );
}

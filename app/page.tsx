import Image from "next/image";
import type { CSSProperties } from "react";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import Countdown from "@/components/Countdown";
import {
  ArrowIcon,
  CalendarIcon,
  CrownIcon,
  FacebookIcon,
  GlobeIcon,
  InstagramIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/Icons";
import { event } from "@/lib/event";

// Deterministic "random" sparkles so server and client render the same markup.
const sparkles = Array.from({ length: 28 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    top: `${(r(2) * 100).toFixed(2)}%`,
    size: `${(2 + r(3) * 3).toFixed(1)}px`,
    delay: `${(r(4) * 8).toFixed(2)}s`,
    duration: `${(6 + r(5) * 8).toFixed(2)}s`,
  };
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  return (
    <>
      <div className="bg-layer" aria-hidden>
        <div className="glow glow-1" />
        <div className="glow glow-2" />
        <div className="glow glow-3" />
        {sparkles.map((s, i) => (
          <span
            key={i}
            className="sparkle"
            style={
              {
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                animationDelay: s.delay,
                animationDuration: s.duration,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <Navbar />

      <main id="top">
        {/* ───────────── HERO ───────────── */}
        <section className="hero">
          <div className="container hero-inner">
            <p className="eyebrow hero-in" style={{ "--i": 0 } as CSSProperties}>
              {event.organiser} presents
            </p>

            <div className="hero-logo-wrap hero-in" style={{ "--i": 1 } as CSSProperties}>
              <div className="rays" aria-hidden />
              <div className="hero-logo-float">
                <Image
                  src="/samrat-logo.png"
                  alt={event.fullName}
                  width={1462}
                  height={697}
                  priority
                  className="hero-logo"
                  sizes="(max-width: 768px) 92vw, 640px"
                />
                <span className="hero-logo-shine" aria-hidden />
              </div>
            </div>

            <div className="hero-meta hero-in" style={{ "--i": 2 } as CSSProperties}>
              <span className="chip">
                <CalendarIcon /> 5 – 8 Jan 2027
              </span>
              <span className="chip">
                <PinIcon /> {event.venue.short}
              </span>
            </div>

            <div className="hero-actions hero-in" style={{ "--i": 3 } as CSSProperties}>
              <a href={event.links.register} {...ext} className="btn btn-gold btn-lg">
                <CrownIcon /> Register Now
              </a>
              <a href="#event" className="btn btn-ghost btn-lg">
                Event Details <ArrowIcon />
              </a>
            </div>

            <div className="hero-in" style={{ "--i": 4 } as CSSProperties}>
              <p className="countdown-title">The battle for the crown begins in</p>
              <Countdown startsAt={event.startsAt} endsAt={event.endsAt} />
            </div>
          </div>

          <a href="#event" className="scroll-cue" aria-label="Scroll to event info">
            <span />
          </a>
        </section>

        {/* ───────────── EVENT INFO ───────────── */}
        <section id="event" className="section">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Mark your calendar</p>
              <h2 className="section-title">Event Info</h2>
              <div className="title-rule" />
            </Reveal>

            <div className="info-grid">
              <Reveal className="card card-date" delay={0}>
                <div className="card-head">
                  <span className="icon-badge">
                    <CalendarIcon />
                  </span>
                  <h3>Date</h3>
                </div>
                <p className="card-text">{event.dateLabel}</p>
                <div className="day-chips">
                  {event.days.map((d, i) => (
                    <div className="day-chip" key={d.day} style={{ "--d": i } as CSSProperties}>
                      <span className="day-num">{d.day}</span>
                      <span className="day-week">{d.weekday}</span>
                    </div>
                  ))}
                </div>
                <p className="card-foot">{event.month}</p>
              </Reveal>

              <Reveal className="card card-venue" delay={120}>
                <div className="card-head">
                  <span className="icon-badge">
                    <PinIcon />
                  </span>
                  <h3>Venue</h3>
                </div>
                <p className="card-text">
                  {event.venue.name}
                  <br />
                  {event.venue.address}
                </p>
                <a href={event.venue.mapsUrl} {...ext} className="link-gold">
                  Open in Google Maps <ArrowIcon />
                </a>
              </Reveal>

              <Reveal className="card card-social" delay={240}>
                <div className="card-head">
                  <span className="icon-badge">
                    <CrownIcon />
                  </span>
                  <h3>Stay Connected</h3>
                </div>
                <ul className="social-list">
                  <li>
                    <a href={event.links.instagram} {...ext} className="social-item">
                      <span className="social-icon ig">
                        <InstagramIcon />
                      </span>
                      <span>
                        <strong>Instagram</strong>
                        <small>{event.links.instagramHandle}</small>
                      </span>
                      <ArrowIcon className="social-arrow" />
                    </a>
                  </li>
                  <li>
                    <a href={event.links.facebook} {...ext} className="social-item">
                      <span className="social-icon fb">
                        <FacebookIcon />
                      </span>
                      <span>
                        <strong>Facebook</strong>
                        <small>Follow for live updates</small>
                      </span>
                      <ArrowIcon className="social-arrow" />
                    </a>
                  </li>
                  <li>
                    <a href={event.links.website} {...ext} className="social-item">
                      <span className="social-icon web">
                        <GlobeIcon />
                      </span>
                      <span>
                        <strong>College Website</strong>
                        <small>{event.links.websiteLabel}</small>
                      </span>
                      <ArrowIcon className="social-arrow" />
                    </a>
                  </li>
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────────── CONTACT ───────────── */}
        <section id="contact" className="section section-alt">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Get in touch</p>
              <h2 className="section-title">Contact Details</h2>
              <div className="title-rule" />
            </Reveal>

            <div className="contact-grid">
              {event.contacts.map((c, i) => (
                <Reveal key={c.phone} className="card contact-card" delay={i * 140} variant={i % 2 ? "right" : "left"}>
                  <span className="contact-avatar" aria-hidden>
                    {c.name.replace(/^Mr\.\s*/, "").charAt(0)}
                  </span>
                  <div className="contact-body">
                    <p className="contact-name">{c.name}</p>
                    <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="contact-phone">
                      {c.phone}
                    </a>
                  </div>
                  <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="call-btn" aria-label={`Call ${c.name}`}>
                    <PhoneIcon />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── CTA ───────────── */}
        <section className="section">
          <div className="container">
            <Reveal variant="zoom" className="cta">
              <div className="cta-glow" aria-hidden />
              <p className="eyebrow">Your throne awaits</p>
              <h2 className="cta-title">Ready to claim the crown?</h2>
              <p className="cta-text">
                Be part of the {event.fullName} 2027. Fill in the registration form and get ready to compete.
              </p>
              <a href={event.links.register} {...ext} className="btn btn-gold btn-lg">
                <CrownIcon /> Register Now
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Image src="/kes-logo.png" alt={event.organiser} width={64} height={65} />
            <div>
              <p className="footer-title">{event.organiser}</p>
              <p className="footer-sub">Tamaso Mā Jyotirgamaya · Estd {event.established}</p>
            </div>
          </div>
          <div className="footer-social">
            <a href={event.links.instagram} {...ext} aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={event.links.facebook} {...ext} aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href={event.links.website} {...ext} aria-label="College website">
              <GlobeIcon />
            </a>
            <a href={event.venue.mapsUrl} {...ext} aria-label="Google Maps">
              <PinIcon />
            </a>
          </div>
        </div>
        <p className="footer-copy">
          © 2027 {event.fullName} · {event.organiser}
        </p>
      </footer>
    </>
  );
}

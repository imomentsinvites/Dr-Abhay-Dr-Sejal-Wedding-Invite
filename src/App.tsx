import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ChevronLeft, ChevronRight, Heart, MapPin, Menu, Volume2,
  VolumeX, X
} from "lucide-react";
import "./styles.css";

const A = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const ENVELOPE = A("images/entry-envelope.webp");
const OPENING_VIDEO = A("videos/opening-video.mp4");
const MUSIC = A("audio/wedding-bg-music.mp3");
const memories = ["memory-1.jpg", "memory-2.jpg", "memory-3.jpg", "memory-4.jpg"];
const memoryCaptions = ["A beautiful beginning", "Moments to cherish", "Together, always", "Our story"];

function useCountdown(target: string) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  return [
    Math.floor(diff / 86400000),
    Math.floor(diff / 3600000) % 24,
    Math.floor(diff / 60000) % 60,
    Math.floor(diff / 1000) % 60,
  ];
}

function Countdown() {
  const values = useCountdown("2027-01-23T17:00:00+05:30");
  return <div className="countdown">
    {["DAYS", "HOURS", "MINUTES", "SECONDS"].map((label, i) =>
      <div className="count-unit" key={label}>
        <strong>{String(values[i]).padStart(2, "0")}</strong><span>{label}</span>
      </div>
    )}
  </div>;
}

function RevealObserver() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle("is-visible", entry.isIntersecting));
    }, { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return null;
}

function PetalCover() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight * 0.82)));
      ref.current.style.setProperty("--petal-progress", String(progress));
      ref.current.style.setProperty("--petal-y", `${progress * -24}%`);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="petal-cover" ref={ref} aria-hidden="true">
    {Array.from({ length: 13 }, (_, i) => <span className={`cover-petal petal-${i + 1}`} key={i} />)}
  </div>;
}

function DateCard({ type, day, weekday, venue }: { type: string; day: string; weekday: string; venue: string }) {
  return <article className="date-card" data-reveal>
    <div className="date-card-content">
      <span className="date-kicker">{type}</span>
      <div className="date-display">
        <strong>{day}</strong>
        <span><b>JANUARY</b><small>{weekday} · 2027</small></span>
      </div>
      <p className="date-place">{venue}</p>
    </div>
  </article>;
}

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const move = (direction: number) => setActiveIndex(current => (current + direction + memories.length) % memories.length);
  return <div className="gallery-shell" data-reveal>
    <div className="gallery-stage">
      {memories.map((file, index) => {
        let offset = index - activeIndex;
        if (offset > memories.length / 2) offset -= memories.length;
        if (offset < -memories.length / 2) offset += memories.length;
        return <figure className={`gallery-card ${offset === 0 ? "is-active" : ""} ${Math.abs(offset) > 1 ? "is-hidden" : ""}`} data-position={offset} key={file}>
          <img src={A(`images/memories/${file}`)} alt={`Dr. Abhay and Dr. Sejal — ${memoryCaptions[index]}`} />
          <figcaption><span className="gallery-tag">✧ A MOMENT TO REMEMBER</span><strong>{memoryCaptions[index]}</strong></figcaption>
        </figure>;
      })}
      <button className="gallery-arrow gallery-prev" onClick={() => move(-1)} aria-label="Previous memory"><ChevronLeft /></button>
      <button className="gallery-arrow gallery-next" onClick={() => move(1)} aria-label="Next memory"><ChevronRight /></button>
    </div>
    <div className="gallery-dots" aria-label="Choose a memory">
      {memories.map((file, index) => <button key={file} className={index === activeIndex ? "active" : ""} onClick={() => setActiveIndex(index)} aria-label={`Show memory ${index + 1}`} />)}
    </div>
  </div>;
}

function PearlTimeline() {
  const engagement = [
    { name: "Ring Ceremony", time: "04:00 PM" },
    { name: "Sagai", time: "06:00 PM" },
    { name: "Dinner", time: "07:00 PM" },
  ];
  const wedding = [
    { name: "Ghurchari", time: "05:00 PM" },
    { name: "Departure of Baraat", time: "07:00 PM" },
  ];
  return <div className="pearl-timeline">
    <div className="timeline-date" data-reveal>
      <span className="timeline-date-label">SUNDAY</span>
      <h3>17 <em>January</em> 2027</h3>
      <p>ENGAGEMENT</p>
    </div>
    <div className="timeline-events">
      {engagement.map((event, index) => <article className={`timeline-event ${index % 2 ? "right" : "left"}`} data-reveal key={event.name}>
        <span className="timeline-pearl" aria-hidden="true" />
        <div className="timeline-event-card"><span className="timeline-time">{event.time}</span><h4>{event.name}</h4></div>
      </article>)}
    </div>
    <div className="timeline-date wedding-date" data-reveal>
      <span className="timeline-date-label">SATURDAY</span>
      <h3>23 <em>January</em> 2027</h3>
      <p>WEDDING</p>
    </div>
    <div className="timeline-events">
      {wedding.map((event, index) => <article className={`timeline-event ${index % 2 ? "right" : "left"}`} data-reveal key={event.name}>
        <span className="timeline-pearl" aria-hidden="true" />
        <div className="timeline-event-card"><span className="timeline-time">{event.time}</span><h4>{event.name}</h4></div>
      </article>)}
    </div>
  </div>;
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 32 32" aria-hidden="true" className="whatsapp-icon">
    <path fill="currentColor" d="M16.02 3.2A12.66 12.66 0 0 0 5.13 22.3L3.4 28.6l6.46-1.69a12.7 12.7 0 1 0 6.16-23.7Zm0 22.98c-1.91 0-3.78-.51-5.42-1.48l-.39-.23-3.84 1 1.02-3.74-.25-.4a10.3 10.3 0 1 1 8.88 4.85Zm5.65-7.72c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.7.16-.2.31-.8 1-1 1.2-.18.21-.36.24-.67.08-.31-.16-1.31-.48-2.5-1.52-.93-.82-1.55-1.83-1.73-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.15-.18.2-.31.31-.52.1-.2.05-.39-.03-.55-.08-.15-.7-1.68-.96-2.3-.25-.6-.5-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.07 1.04-1.07 2.55s1.1 2.96 1.25 3.16c.15.21 2.16 3.3 5.23 4.63.73.31 1.3.5 1.74.64.73.23 1.4.2 1.92.12.59-.09 1.83-.75 2.09-1.48.26-.73.26-1.35.18-1.48-.08-.13-.28-.2-.59-.36Z" />
  </svg>;
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const unlockTimer = useRef<number | null>(null);
  const [opened, setOpened] = useState(false);
  const [scrollEnabled, setScrollEnabled] = useState(false);
  const [muted, setMuted] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [active, setActive] = useState("invite");

  useEffect(() => {
    document.body.classList.toggle("locked", !scrollEnabled);
    return () => document.body.classList.remove("locked");
  }, [scrollEnabled]);

  useEffect(() => () => {
    if (unlockTimer.current !== null) window.clearTimeout(unlockTimer.current);
  }, []);

  const open = () => {
    if (opened) return;
    setOpened(true);
    const music = audioRef.current?.play();
    music?.catch(() => setMuted(true));
    const opening = videoRef.current?.play();
    opening?.catch(() => undefined);
    // Start the three-second scroll countdown immediately on the user's tap.
    unlockTimer.current = window.setTimeout(() => setScrollEnabled(true), 3000);
  };

  useEffect(() => {
    const ids = ["invite", "dates", "countdown", "album", "events", "venues", "rsvp"];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    ids.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [scrollEnabled]);

  const engagementGoogle = "https://www.google.com/maps/search/?api=1&query=Anand+Regency+Hapur+Uttar+Pradesh+245101";
  const engagementApple = "https://maps.apple.com/?q=Anand+Regency,+Hapur,+Uttar+Pradesh+245101";
  const weddingGoogle = "https://www.google.com/maps/search/?api=1&query=Saryu+Mahal+Jagatpura+Jaipur+Rajasthan+302017";
  const weddingApple = "https://maps.apple.com/?q=Saryu+Mahal,+Jagatpura,+Jaipur,+Rajasthan+302017";

  return <main className="site">
    <RevealObserver />
    <audio ref={audioRef} src={MUSIC} loop preload="none" muted={muted} />
    {opened && <button className="sound-toggle" aria-label="Toggle music" onClick={() => {
      const next = !muted;
      setMuted(next);
      if (!next) audioRef.current?.play().catch(() => undefined);
    }}>{muted ? <VolumeX /> : <Volume2 />}</button>}

    <section className={`entry ${opened ? "playing" : ""}`} id="top" onClick={!opened ? open : undefined} role={!opened ? "button" : undefined} tabIndex={!opened ? 0 : undefined} onKeyDown={!opened ? event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } } : undefined} aria-label={!opened ? "Tap anywhere to open the invitation" : undefined}>
      <img className="entry-image" src={ENVELOPE} alt="Wedding invitation envelope" onError={event => { event.currentTarget.style.display = "none"; }} />
      <video ref={videoRef} className="entry-video" src={OPENING_VIDEO} playsInline preload="metadata" />
      {!opened && <span className="tap-open">Tap seal to open</span>}
      {scrollEnabled && <a className="entry-scroll" href="#invite">Scroll down <ArrowDown size={18} /></a>}
    </section>

    <nav className="nav-bar"><a className="nav-monogram" href="#top">A<span>&</span>S</a>
      <button className="nav-mobile" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle navigation">{navOpen ? <X /> : <Menu />}</button>
      <div className={`nav-links ${navOpen ? "show" : ""}`}>
        {[["invite", "INVITATION"], ["dates", "DATES"], ["album", "ALBUM"], ["events", "EVENTS"], ["venues", "VENUES"], ["rsvp", "RSVP"]].map(([id, label]) =>
          <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={() => setNavOpen(false)}>{label}</a>
        )}
      </div>
    </nav>

    <section className="invitation section-ivory" id="invite">
      <div className="ornament-line">✧</div>
      <span className="eyebrow" data-reveal>WITH THE BLESSINGS OF OUR FAMILIES</span>
      <div className="parents-tribute" data-reveal>
        <span className="parents-caption">ELDER BLESSINGS</span>
        <p className="grandparents">Mrs. Kanta Tyagi <i>&amp;</i> Dr. Onkar Singh Tyagi</p>
        <small>GRANDPARENTS OF THE GROOM</small>
      </div>
      <div className="parents-grid">
        <article className="parent-card" data-reveal><span className="parents-caption">GROOM'S PARENTS</span><h3>Mrs. Nisha Tyagi<br /><i>&amp;</i><br />Mr. Rajeev Tyagi</h3></article>
        <article className="parent-card" data-reveal><span className="parents-caption">BRIDE'S PARENTS</span><h3>Mrs. Rajni Tyagi<br /><i>&amp;</i><br />Mr. Rajeev Kumar Tyagi</h3></article>
      </div>
      <div className="family-copy" data-reveal><p>joyfully invite you to celebrate the wedding of</p></div>
      <h1 className="couple-name" data-reveal>Dr. Abhay <span className="couple-amp">&amp;</span> Dr. Sejal</h1>
      <div className="ornament-line bottom">✧</div>
      <p className="invitation-quote" data-reveal>Join us for days of celebration, cherished traditions, laughter, and unforgettable memories as two hearts begin their forever.</p>
    </section>

    <section className="dates-section" id="dates">
      <div className="section-inner">
        <span className="eyebrow" data-reveal>SAVE THE DATE</span>
        <h2 className="script-heading" data-reveal>Two beautiful beginnings</h2>
        <div className="date-pair date-pair-covered">
          <DateCard type="ENGAGEMENT" day="17" weekday="SUNDAY" venue="Anand Regency · Hapur" />
          <DateCard type="WEDDING" day="23" weekday="SATURDAY" venue="Saryu Mahal · Jaipur" />
          <PetalCover />
        </div>
      </div>
    </section>

    <section className="countdown-section" id="countdown">
      <span className="eyebrow" data-reveal>THE BIG DAY IS APPROACHING</span>
      <h2 className="script-heading" data-reveal>Countdown to Forever</h2>
      <Countdown />
    </section>

    <section className="memories-section section-ivory" id="album">
      <span className="eyebrow" data-reveal>CAPTURED MOMENTS</span>
      <h2 className="script-heading gold-script" data-reveal>Glimpses of Love</h2>
      <Gallery />
    </section>

    <section className="events-section" id="events">
      <div className="section-inner">
        <span className="eyebrow" data-reveal>THE CELEBRATIONS</span>
        <h2 className="script-heading" data-reveal>Wedding Festivities</h2>
        <PearlTimeline />
      </div>
    </section>

    <section className="venues-section section-ivory" id="venues">
      <span className="eyebrow" data-reveal>CELEBRATE WITH US</span>
      <h2 className="script-heading gold-script" data-reveal>The Venues</h2>
      <div className="venue-grid">
        <article className="venue-card" data-reveal>
          <span className="venue-type">ENGAGEMENT · 17 JANUARY</span>
          <h3>Anand Regency</h3><p>Hapur, Uttar Pradesh – 245101</p>
          <div className="venue-links">
            <a href={engagementGoogle} target="_blank" rel="noreferrer"><MapPin size={15} /> Google Maps</a>
            <a href={engagementApple} target="_blank" rel="noreferrer"><MapPin size={15} /> Apple Maps</a>
          </div>
        </article>
        <article className="venue-card" data-reveal>
          <span className="venue-type">WEDDING · 23 JANUARY</span>
          <h3>Saryu Mahal</h3><p>Jagatpura, Jaipur, Rajasthan – 302017</p>
          <div className="venue-links">
            <a href={weddingGoogle} target="_blank" rel="noreferrer"><MapPin size={15} /> Google Maps</a>
            <a href={weddingApple} target="_blank" rel="noreferrer"><MapPin size={15} /> Apple Maps</a>
          </div>
        </article>
      </div>
    </section>

    <section className="rsvp-section" id="rsvp">
      <div className="rsvp-frame">
        <span className="eyebrow" data-reveal>YOUR PRESENCE IS OUR PRESENT</span>
        <h2 className="script-heading" data-reveal>R S V P</h2>
        <p data-reveal>For any details or assistance, please feel free to reach out.</p>
        <div className="rsvp-contacts">
          <article className="rsvp-contact"><strong>Mr. Rajeev Tyagi</strong><small>+91 98977 84212</small><div className="contact-actions"><a href="tel:+919897784212"><span className="call-symbol">☎</span> Call</a><a href="https://wa.me/919897784212" target="_blank" rel="noreferrer"><span><WhatsAppIcon /></span> WhatsApp</a></div></article>
          <article className="rsvp-contact"><strong>Mrs. Nisha Tyagi</strong><small>+91 96755 51176</small><div className="contact-actions"><a href="tel:+919675551176"><span className="call-symbol">☎</span> Call</a><a href="https://wa.me/919675551176" target="_blank" rel="noreferrer"><span><WhatsAppIcon /></span> WhatsApp</a></div></article>
        </div>
        <div className="rsvp-bottom">WITH LOVE &amp; BLESSINGS<br /><b>Dr. Abhay &amp; Dr. Sejal</b></div>
      </div>
    </section>
    <footer className="footer">MADE WITH LOVE <Heart size={12} fill="currentColor" /> FOR ABHAY &amp; SEJAL</footer>
  </main>;
}

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ChevronLeft, ChevronRight, Heart, MapPin, Menu, Phone, Volume2,
  VolumeX, X
} from "lucide-react";
import "./styles.css";

const A = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const ENVELOPE = A("images/entry-envelope.png");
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



function PetalScatter() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const layer = ref.current;
      if (!layer) return;
      const rect = layer.getBoundingClientRect();
      // Begin as the floral veil reaches the viewport, then send every petal
      // beyond the viewport edges so both date cards are completely clear.
      const progress = Math.max(0, Math.min(1,
        (window.innerHeight * 0.78 - rect.top) / Math.max(1, rect.height * 0.62)
      ));
      const radius = Math.hypot(window.innerWidth, window.innerHeight) * 1.25;
      layer.querySelectorAll<HTMLElement>(".scatter-petal").forEach((petal, index) => {
        const angle = ((index * 137.508) - 90) * Math.PI / 180;
        const distance = radius + (index % 4) * 55;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        const rotation = (index % 2 ? 1 : -1) * (150 + (index % 5) * 38);
        const drift = Math.sin(progress * Math.PI) * (index % 3 - 1) * 22;
        petal.style.transform = `translate3d(${dx * progress + drift}px, ${dy * progress}px, 0) rotate(${rotation * progress}deg) scale(${1 - progress * 0.12})`;
        petal.style.opacity = String(1 - Math.pow(progress, 1.35));
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Deliberately varied positions, sizes and angles create a loose, natural veil.
  const petals = [
    [3, 7, 54, 0], [15, 2, 43, 2], [28, 12, 62, 1], [42, 1, 48, 3],
    [56, 9, 58, 0], [70, 2, 45, 2], [84, 10, 60, 1], [96, 3, 42, 3],
    [8, 31, 46, 1], [22, 27, 58, 3], [38, 35, 44, 0], [53, 28, 64, 2],
    [68, 36, 47, 1], [82, 29, 56, 0], [94, 38, 45, 3],
    [2, 60, 57, 2], [17, 69, 44, 0], [32, 57, 61, 1], [48, 68, 46, 3],
    [63, 59, 55, 2], [78, 68, 43, 0], [92, 60, 60, 1],
    [10, 88, 46, 3], [27, 91, 57, 2], [45, 86, 43, 1], [61, 94, 54, 0],
    [77, 88, 47, 3], [94, 92, 58, 2]
  ];
  return <div className="petal-scatter" ref={ref} aria-hidden="true">
    {petals.map(([left, top, size, tone], index) => <span
      className={`scatter-petal petal-tone-${tone}`}
      key={index}
      style={{ left: `${left}%`, top: `${top}%`, width: `${size}px`, height: `${size * 1.38}px`, transform: `rotate(${(index * 31) % 70 - 35}deg)` }}
    />)}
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
          <img src={A(`images/${file}`)} alt={`Dr. Abhay and Dr. Sejal — ${memoryCaptions[index]}`} />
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
  const timelineRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const groups = timelineRef.current?.querySelectorAll<HTMLElement>(".timeline-events");
      groups?.forEach(group => {
        const rect = group.getBoundingClientRect();
        const travel = Math.max(1, rect.height - 18);
        const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.62 - rect.top) / travel));
        group.style.setProperty("--group-pearl-progress", String(progress));
        group.style.setProperty("--group-pearl-y", `${progress * Math.max(0, rect.height - 19)}px`);
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  const engagement = [{ name: "Ring Ceremony", time: "04:00 PM", venue: "Anand Regency" }, { name: "Sagai", time: "06:00 PM", venue: "Anand Regency" }, { name: "Dinner", time: "07:00 PM", venue: "Anand Regency" }];
  const wedding = [{ name: "Ghurchari", time: "05:00 PM", venue: "Hotel Mayura Palace" }, { name: "Departure of Baraat", time: "07:00 PM", venue: "Hotel Mayura Palace" }];
  return <div className="pearl-timeline" ref={timelineRef}>
    <div className="timeline-date" data-reveal><span className="timeline-date-label">SUNDAY</span><h3>17 <em>January</em> 2027</h3><p>ENGAGEMENT · ANAND REGENCY</p></div>
    <div className="timeline-events engagement-events">
      <span className="timeline-group-pearl" aria-hidden="true" />
      {engagement.map((event, index) => <article className={`timeline-event ${index % 2 ? "right" : "left"}`} data-reveal key={event.name}><div className="timeline-event-card"><span className="timeline-time">{event.time}</span><h4>{event.name}</h4><span className="timeline-venue">{event.venue}</span></div></article>)}
    </div>
    <div className="timeline-date wedding-date" data-reveal><span className="timeline-date-label">SATURDAY</span><h3>23 <em>January</em> 2027</h3><p>WEDDING · SARYU MAHAL</p></div>
    <div className="timeline-events wedding-events">
      <span className="timeline-group-pearl" aria-hidden="true" />
      {wedding.map((event, index) => <article className={`timeline-event ${index % 2 ? "right" : "left"}`} data-reveal key={event.name}><div className="timeline-event-card"><span className="timeline-time">{event.time}</span><h4>{event.name}</h4><span className="timeline-venue">{event.venue}</span></div></article>)}
    </div>
  </div>;
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 32 32" aria-hidden="true" className="whatsapp-icon">
    <path fill="currentColor" d="M16.02 3.2A12.66 12.66 0 0 0 5.13 22.3L3.4 28.6l6.46-1.69a12.7 12.7 0 1 0 6.16-23.7Zm0 22.98c-1.91 0-3.78-.51-5.42-1.48l-.39-.23-3.84 1 1.02-3.74-.25-.4a10.3 10.3 0 1 1 8.88 4.85Zm5.65-7.72c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.7.16-.2.31-.8 1-1 1.2-.18.21-.36.24-.67.08-.31-.16-1.31-.48-2.5-1.52-.93-.82-1.55-1.83-1.73-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.15-.18.2-.31.31-.52.1-.2.05-.39-.03-.55-.08-.15-.7-1.68-.96-2.3-.25-.6-.5-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.07 1.04-1.07 2.55s1.1 2.96 1.25 3.16c.15.21 2.16 3.3 5.23 4.63.73.31 1.3.5 1.74.64.73.23 1.4.2 1.92.12.59-.09 1.83-.75 2.09-1.48.26-.73.26-1.35.18-1.48-.08-.13-.28-.2-.59-.36Z" />
  </svg>;
}

function CallIcon() { return <Phone size={20} strokeWidth={2.2} aria-hidden="true" />; }

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const unlockTimer = useRef<number | null>(null);
  const openedOnce = useRef(false);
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
    if (openedOnce.current) return;
    openedOnce.current = true;
    // Both play() calls happen synchronously in the same opening gesture.
    // This is important for iOS Safari, which may reject delayed audio playback.
    const audio = audioRef.current;
    const video = videoRef.current;
    if (audio) {
      audio.muted = false;
      audio.volume = 1;
      audio.currentTime = 0;
      void audio.play().catch(() => undefined);
    }
    if (video) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    }
    setMuted(false);
    setOpened(true);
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
  const baraatGoogle = "https://www.google.com/maps/search/?api=1&query=Hotel+Mayura+Palace+Jaipur+Rajasthan";
  const baraatApple = "https://maps.apple.com/?q=Hotel+Mayura+Palace,+Jaipur,+Rajasthan";

  return <main className="site">
    <RevealObserver />
    <audio ref={audioRef} src={MUSIC} loop preload="auto" muted={muted} />
    {opened && <button className="sound-toggle" aria-label="Toggle music" onClick={() => {
      const next = !muted;
      setMuted(next);
      if (!next) {
        const audio = audioRef.current;
        if (audio) { audio.muted = false; audio.play().then(() => setMuted(false)).catch(() => setMuted(true)); }
      }
    }}>{muted ? <VolumeX /> : <Volume2 />}</button>}

    <section className={`entry ${opened ? "playing" : ""}`} id="top" onPointerDown={open} onClick={open} aria-label="Tap anywhere to open the wedding invitation">
      <img className="entry-image" src={ENVELOPE} alt="Wedding invitation envelope" onError={event => { event.currentTarget.style.display = "none"; }} />
      <video ref={videoRef} className="entry-video" src={OPENING_VIDEO} playsInline preload="auto" controls={false} disablePictureInPicture />
      {!opened && <button className="tap-open" onClick={event => { event.stopPropagation(); open(); }}>Tap seal to open</button>}
      {scrollEnabled && <a className="entry-scroll" href="#invite">Scroll down <ArrowDown size={18} /></a>}
    </section>

    <nav className="nav-bar"><a className="nav-monogram" href="#top" aria-label="Abhay and Sejal"><span className="monogram-a">A</span><span className="monogram-amp">&amp;</span><span className="monogram-s">S</span></a>
      <button className="nav-mobile" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle navigation">{navOpen ? <X /> : <Menu />}</button>
      <div className={`nav-links ${navOpen ? "show" : ""}`}>
        {[["invite", "INVITATION"], ["dates", "DATES"], ["album", "ALBUM"], ["events", "EVENTS"], ["venues", "VENUES"], ["rsvp", "RSVP"]].map(([id, label]) =>
          <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={() => setNavOpen(false)}>{label}</a>
        )}
      </div>
    </nav>

    <section className="invitation section-ivory" id="invite">
      <div className="ornament-line">✧</div>
      <span className="eyebrow" data-reveal>WITH THE DIVINE BLESSINGS OF</span>
      <p className="grandparents" data-reveal>Mrs. Kanta Tyagi &amp; Dr. Onkar Singh Tyagi</p>
      <span className="sub-label" data-reveal>GRANDPARENTS OF THE GROOM</span>
      <div className="family-copy" data-reveal><span className="family-ornament">✧ &nbsp; THE FAMILIES &nbsp; ✧</span><h3>Mrs. Nisha Tyagi &amp; Mr. Rajeev Tyagi</h3><p>cordially request the honour of your gracious presence and blessings on the auspicious occasion of the wedding celebrations of their beloved son</p></div>
      <h1 className="couple-name" data-reveal>Dr. Abhay</h1>
      <div className="with-heart"><span /><Heart size={15} fill="currentColor" /><em>with</em><span /></div>
      <h1 className="couple-name" data-reveal>Dr. Sejal</h1>
      <p className="bride-parents" data-reveal>Daughter of Mrs. Rajni Tyagi &amp; Mr. Rajeev Kumar Tyagi</p>
      <div className="ornament-line bottom">✧</div>
      <p className="invitation-quote" data-reveal>Join us for days of celebration, cherished traditions, laughter, and unforgettable memories as two hearts begin their forever.</p>
    </section>

    <section className="dates-section" id="dates">
      <div className="section-inner">
        <span className="eyebrow" data-reveal>SAVE THE DATE</span>
        <h2 className="script-heading" data-reveal>Two beautiful beginnings</h2>
        <div className="date-reveal-wrap">
          <div className="date-pair">
            <DateCard type="ENGAGEMENT" day="17" weekday="SUNDAY" venue="Anand Regency · Hapur" />
            <DateCard type="WEDDING" day="23" weekday="SATURDAY" venue="Saryu Mahal · Jaipur" />
          </div>
          <PetalScatter />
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
          <span className="venue-type">GHURCHARI · BARAAT DEPARTURE</span>
          <h3>Hotel Mayura Palace</h3><p>Jaipur, Rajasthan · Venue for Ghurchari and Departure of Baraat</p>
          <div className="venue-links">
            <a href={baraatGoogle} target="_blank" rel="noreferrer"><MapPin size={15} /> Google Maps</a>
            <a href={baraatApple} target="_blank" rel="noreferrer"><MapPin size={15} /> Apple Maps</a>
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
          <div className="rsvp-person">
            <strong>Mr. Rajeev Tyagi</strong><small>+91 98977 84212</small>
            <div className="rsvp-actions"><a href="tel:+919897784212"><CallIcon /> Call</a><a href="https://wa.me/919897784212" target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp</a></div>
          </div>
          <div className="rsvp-person">
            <strong>Mrs. Nisha Tyagi</strong><small>+91 96755 51176</small>
            <div className="rsvp-actions"><a href="tel:+919675551176"><CallIcon /> Call</a><a href="https://wa.me/919675551176" target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp</a></div>
          </div>
        </div>
        <div className="rsvp-bottom">WITH LOVE &amp; BLESSINGS<br /><b>Dr. Abhay &amp; Dr. Sejal</b></div>
      </div>
    </section>
    <footer className="footer">MADE WITH LOVE <Heart size={12} fill="currentColor" /> FOR ABHAY &amp; SEJAL</footer>
  </main>;
}


/* Save-the-date floral veil: individual soft, realistic petals with a full outward scatter. */
.date-reveal-wrap {
  position: relative !important;
  isolation: isolate;
}
.date-reveal-wrap .date-pair {
  position: relative;
  z-index: 1;
}
.petal-scatter {
  --scatter-progress: 0;
  position: absolute !important;
  z-index: 6 !important;
  inset: -18px -2vw -18px !important;
  overflow: visible !important;
  pointer-events: none;
  border: 0 !important;
  border-radius: 0 !important;
  clip-path: none !important;
  background: none !important;
  box-shadow: none !important;
  opacity: 1 !important;
}
.scatter-petal {
  position: absolute;
  display: block;
  border: 1px solid #fff7ed9c;
  border-radius: 8% 92% 12% 88% / 12% 78% 22% 88%;
  transform-origin: 50% 75%;
  box-shadow: inset 2px 3px 7px #fff9, inset -3px -5px 8px #57202a20, 0 5px 11px #21080d22;
  transition: transform 1.05s cubic-bezier(.18,.72,.2,1), opacity .72s ease;
  will-change: transform, opacity;
  backface-visibility: hidden;
}
.scatter-petal::before {
  content: "";
  position: absolute;
  left: 49%;
  top: 9%;
  height: 78%;
  width: 1px;
  border-radius: 50%;
  background: linear-gradient(transparent, #8d55524d 34%, #fffaf0a8 52%, transparent);
  transform: rotate(7deg);
}
.scatter-petal::after {
  content: "";
  position: absolute;
  inset: 20% 24% 26% 22%;
  border-left: 1px solid #fff8ed66;
  border-radius: 50%;
  transform: rotate(-20deg);
}
.scatter-petal.petal-tone-0 {
  background: radial-gradient(ellipse at 30% 22%, #fff8f0 0%, #efcfc5 34%, #d69a98 72%, #ad6a72 100%);
}
.scatter-petal.petal-tone-1 {
  background: radial-gradient(ellipse at 30% 22%, #fff9e9 0%, #ead9b2 36%, #c9aa70 74%, #9a7948 100%);
}
.scatter-petal.petal-tone-2 {
  background: radial-gradient(ellipse at 30% 22%, #fffdf5 0%, #f0e7d8 38%, #d4c5b0 76%, #a99783 100%);
}
.scatter-petal.petal-tone-3 {
  background: radial-gradient(ellipse at 30% 22%, #fff5ef 0%, #e7c0bd 36%, #c98288 74%, #984d5a 100%);
}
@media (max-width: 700px) {
  .petal-scatter { inset: -18px -3vw -18px !important; }
}
@media (prefers-reduced-motion: reduce) {
  .scatter-petal { transition: none !important; }
}

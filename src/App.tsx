import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowDown, CalendarDays, Heart, MapPin, Phone, Volume2,
  VolumeX
} from "lucide-react";
import "./styles.css";

const A = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const OPENING_POSTER = A("images/opening-video-poster.jpg");
const OPENING_VIDEO = A("videos/opening-video.mp4");
const CONTINUATION_VIDEO = A("videos/continuation-video.mp4");
const MUSIC = A("audio/wedding-bg-music.mp3");
const AS_LOGO = A("images/as-medical-logo.webp");
const memories = ["memory-1.jpg", "memory-2.jpg", "memory-3.jpg", "memory-4.jpg", "memory-5.jpg", "memory-6.jpg"];
const memoryCaptions = ["A beautiful beginning", "Moments to cherish", "Together, always", "Our story", "A moment of joy", "Forever memories"];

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
  const googleCalendar = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding%20of%20Dr.%20Abhay%20%26%20Dr.%20Sejal&dates=20270123T113000Z/20270123T160000Z&details=Wedding%20celebrations&location=Saryu%20Mahal%2C%20Jaipur";
  const ics = "data:text/calendar;charset=utf-8," + encodeURIComponent("BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:20270123T113000Z\nDTEND:20270123T160000Z\nSUMMARY:Wedding of Dr. Abhay & Dr. Sejal\nLOCATION:Saryu Mahal, Jaipur\nEND:VEVENT\nEND:VCALENDAR");
  return <div className="countdown-panel" data-reveal>
    <h2 className="script-heading">Countdown to Forever</h2>
    <div className="countdown">
      {["DAYS", "HOURS", "MINUTES", "SECONDS"].map((label, i) =>
        <div className="count-unit" key={label}>
          <strong>{String(values[i]).padStart(2, "0")}</strong><span>{label}</span>
        </div>
      )}
    </div>
    <div className="calendar-actions">
      <a href={googleCalendar} target="_blank" rel="noreferrer"><CalendarDays size={15} strokeWidth={1.9} aria-hidden="true" /> <span>SAVE TO GOOGLE CALENDAR</span></a>
      <a href={ics} download="abhay-sejal-wedding.ics"><CalendarDays size={15} strokeWidth={1.9} aria-hidden="true" /> <span>APPLE / OUTLOOK (.ICS)</span></a>
    </div>
  </div>;
}

function RevealObserver() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        // Toggle in both directions so the reveal replays whenever the visitor
        // scrolls away and returns to this section.
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -7% 0px" });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return null;
}



function DateCard({ type, day, weekday, venue }: { type: string; day: string; weekday: string; venue: string }) {
  return <article className="date-card" data-reveal>
    <div className="date-card-content">
      <span className="date-kicker">✧ {type} ✧</span>
      <div className="date-display">
        <span className="date-cell"><strong>{day}</strong><small>{weekday}</small></span>
        <span className="date-cell"><b>January</b><small>MONTH</small></span>
        <span className="date-cell"><b>2027</b><small>YEAR</small></span>
      </div>
      <p className="date-place"><MapPin size={13} /> {venue}</p>
    </div>
  </article>;
}

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const move = (direction: number) => setActiveIndex(current => (current + direction + memories.length) % memories.length);
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) > 38) move(delta < 0 ? 1 : -1);
  };
  const cancelPointer = () => { pointerStart.current = null; };
  return <div className="gallery-shell" data-reveal>
    <div className="gallery-stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={cancelPointer} onPointerLeave={cancelPointer} aria-label="Swipe left or right to browse the photo gallery">
      {memories.map((file, index) => {
        let offset = index - activeIndex;
        if (offset > memories.length / 2) offset -= memories.length;
        if (offset < -memories.length / 2) offset += memories.length;
        return <figure className={`gallery-card ${offset === 0 ? "is-active" : ""} ${Math.abs(offset) > 1 ? "is-hidden" : ""}`} data-position={offset} key={file}>
          <img src={A(`images/${file}`)} alt={`Dr. Abhay and Dr. Sejal — ${memoryCaptions[index]}`} />
          <figcaption><span className="gallery-tag">✧ A MOMENT TO REMEMBER</span><strong>{memoryCaptions[index]}</strong></figcaption>
        </figure>;
      })}
    </div>
    <p className="gallery-swipe-hint">MOMENTS TOGETHER</p>
  </div>;
}

function EventIcon({ kind }: { kind: "rings" | "cloche" | "kalash" | "dhol" | "horse" | "wedding" | "baraat" }) {
  if (kind === "horse") return <img className="event-emblem event-emblem-horse flaticon-emblem" src="https://cdn-icons-png.flaticon.com/512/15374/15374551.png" alt="" aria-hidden="true" />;
  if (kind === "wedding") return <img className="event-emblem event-emblem-wedding flaticon-emblem" src="https://cdn-icons-png.flaticon.com/512/5067/5067078.png" alt="" aria-hidden="true" />;
  if (kind === "baraat") return <img className="event-emblem event-emblem-baraat flaticon-emblem" src="https://cdn-icons-png.flaticon.com/512/4165/4165189.png" alt="" aria-hidden="true" />;
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.45, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return <svg className={`event-emblem event-emblem-${kind}`} viewBox="0 0 48 48" aria-hidden="true">
    {kind === "rings" && <g {...common}><circle cx="19" cy="26" r="10"/><circle cx="29" cy="26" r="10"/><path d="M14 11l5-5 5 5-5 5zM24 11l5-5 5 5-5 5z"/><path d="M19 16v-2M29 16v-2"/></g>}
    {kind === "cloche" && <g {...common}><path d="M8 32h32M11 32c0-10 6-17 13-17s13 7 13 17M21 12a3 3 0 1 1 6 0M6 36h36"/><path d="M24 15v-2"/></g>}
    {kind === "kalash" && <g {...common}><path d="M15 20h18l-2 19H17zM13 20h22M18 16h12M21 12h6M24 12V6M18 15c-3-2-4-5-4-7 4 1 7 3 8 7M30 15c3-2 4-5 4-7-4 1-7 3-8 7"/><path d="M20 27h8"/></g>}
    {kind === "dhol" && <g {...common}><path d="M11 17l25 8-4 12-25-8zM11 17l5-5 25 8-5 5M7 29l5-5M32 37l5-5M16 12l-4-4M23 15l-4-4M30 17l-4-4"/><path d="M18 19l-4 12M27 22l-4 12"/></g>}
  </svg>;
}

type TimelineEvent = { name: string; time: string; venue: string; icon: "rings" | "cloche" | "kalash" | "dhol" | "horse" | "wedding" | "baraat"; subtitle?: string };

function PearlTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = timeline.getBoundingClientRect();
        const pearl = timeline.querySelector<HTMLElement>(".timeline-moving-pearl");
        if (!pearl) return;
        // The pearl's centre must travel exactly between the two ends of the CSS rail.
        const railStart = 68;
        const railEnd = timeline.clientHeight - 20;
        const pearlSize = pearl.offsetHeight || 17;
        const minTop = railStart - pearlSize / 2;
        const maxTop = Math.max(minTop, railEnd - pearlSize / 2);
        const anchorY = Math.round(window.innerHeight * 0.58);
        const rawTop = anchorY - rect.top - pearlSize / 2;
        const top = Math.max(minTop, Math.min(maxTop, rawTop));
        const onLine = rawTop >= minTop && rawTop <= maxTop;
        const overDate = Array.from(timeline.querySelectorAll<HTMLElement>(".timeline-date")).some(date => {
          const dateRect = date.getBoundingClientRect();
          return anchorY >= dateRect.top - 12 && anchorY <= dateRect.bottom + 12;
        });
        pearl.style.top = `${top}px`;
        pearl.style.transform = "translateX(-50%)";
        timeline.classList.toggle("pearl-hidden", !onLine || overDate);
      });
    };
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(timeline);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const engagement: TimelineEvent[] = [
    { name: "Ring Ceremony", time: "04:00 PM", venue: "Anand Regency, Hapur", icon: "rings" as const },
    { name: "Sagai", subtitle: "Followed by Dinner", time: "06:00 PM", venue: "Anand Regency, Hapur", icon: "cloche" as const },
  ];
  const wedding: TimelineEvent[] = [
    { name: "Ghurchari", time: "04:00 PM", venue: "Hotel Mayura Palace", icon: "horse" as const },
    { name: "Departure of Baraat", time: "06:00 PM", venue: "Hotel Mayura Palace", icon: "baraat" as const },
    { name: "Wedding Festivities", time: "09:00 PM", venue: "Saryu Mahal", icon: "wedding" as const },
  ];
  const renderGroup = (events: TimelineEvent[], className: string) => <div className={`timeline-events ${className}`}>
    {events.map((event, index) => <article className={`timeline-event ${index % 2 ? "right" : "left"}`} data-reveal key={event.name}>
      <EventIcon kind={event.icon} />
      <div className="timeline-event-card">
        <span className="timeline-event-date">{className === "engagement-events" ? "17 JAN 2027" : "23 JAN 2027"}</span>
        <span className="timeline-time">{event.time}</span>
        <h4>{event.name}{"subtitle" in event && event.subtitle && <><br /><small>{event.subtitle}</small></>}</h4>
        <span className="timeline-venue"><MapPin size={13} /> {event.venue}</span>
      </div>
    </article>)}
  </div>;
  return <div className="pearl-timeline" id="timeline" ref={timelineRef}>
    <span className="timeline-moving-pearl" aria-hidden="true" />
    <div className="timeline-date" data-reveal><span className="timeline-date-label">SUNDAY</span><h3>17 <em>January</em> 2027</h3><p>ENGAGEMENT · ANAND REGENCY</p></div>
    {renderGroup(engagement, "engagement-events")}
    <div className="timeline-date wedding-date" data-reveal><span className="timeline-date-label">SATURDAY</span><h3>23 <em>January</em> 2027</h3><p>WEDDING · SARYU MAHAL</p></div>
    {renderGroup(wedding, "wedding-events")}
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
  const continuationVideoRef = useRef<HTMLVideoElement>(null);
  const [continuationActive, setContinuationActive] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const unlockTimer = useRef<number | null>(null);
  const openedOnce = useRef(false);
  const [opened, setOpened] = useState(false);
  const [openingFrameReady, setOpeningFrameReady] = useState(false);
  const [scrollEnabled, setScrollEnabled] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [active, setActive] = useState("invite");
  const [navVisible, setNavVisible] = useState(false);
  const [ganeshVisible, setGaneshVisible] = useState(false);
  const ganeshTimer = useRef<number | null>(null);

  useEffect(() => {
    const updateNav = () => setNavVisible(window.scrollY > window.innerHeight * 0.55);
    window.addEventListener("scroll", updateNav, { passive: true });
    updateNav();
    return () => window.removeEventListener("scroll", updateNav);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("locked", !scrollEnabled);
    return () => document.body.classList.remove("locked");
  }, [scrollEnabled]);

  useEffect(() => () => {
    if (unlockTimer.current !== null) window.clearTimeout(unlockTimer.current);
    if (ganeshTimer.current !== null) window.clearTimeout(ganeshTimer.current);
  }, []);


  // On iOS Safari, `playing` does not guarantee that a decoded frame has
  // reached the screen. Keep the poster visible until the compositor presents
  // the first real frame.
  const handleOpeningPlaying = () => {
    const video = videoRef.current;
    if (!video) return;
    const videoWithFrameCallback = video as HTMLVideoElement & {
      requestVideoFrameCallback?: (callback: (now: number, metadata: unknown) => void) => number;
    };
    if (videoWithFrameCallback.requestVideoFrameCallback) {
      videoWithFrameCallback.requestVideoFrameCallback(() => {
        setOpeningFrameReady(true);
      });
    } else {
      // Older Safari fallback: wait until playback has advanced beyond frame 0.
      const revealAfterProgress = () => {
        if (video.currentTime > 0.04 && video.readyState >= 2) {
          setOpeningFrameReady(true);
          video.removeEventListener("timeupdate", revealAfterProgress);
        }
      };
      video.addEventListener("timeupdate", revealAfterProgress);
    }
  };

  const open = () => {
    if (openedOnce.current) return;
    openedOnce.current = true;
    // Both play() calls happen synchronously in the same opening gesture.
    // This is important for iOS Safari, which may reject delayed audio playback.
    const audio = audioRef.current;
    const video = videoRef.current;
    if (audio) {
      audio.muted = false;
      audio.volume = 0.75;
      // Keep this play() call inside the opening tap so iOS Safari treats it
      // as a user-initiated playback request.
      void audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    }
    if (video) {
      video.muted = true;
      // The video is already mounted as the entry screen and held at frame 0.
      // Do not seek back to 0 here: that can trigger a second decode and a
      // visible poster/frame flash on mobile Safari.
      void video.play().catch(() => undefined);
      ganeshTimer.current = window.setTimeout(() => setGaneshVisible(true), 6000);
    }
    // The continuation is preloaded before the tap. Starting it muted from the
    // same gesture warms Safari's decoder; it stays visually hidden until handoff.
    const continuation = continuationVideoRef.current;
    if (continuation) {
      continuation.muted = true;
      continuation.currentTime = 0;
      void continuation.play().then(() => continuation.pause()).catch(() => undefined);
    }
    setOpened(true);
    unlockTimer.current = window.setTimeout(() => setScrollEnabled(true), 3000);
  };

  useEffect(() => {
    const ids = ["invite", "dates", "countdown", "album", "events", "venues", "rsvp", "thankyou"];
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
    <audio
      ref={audioRef}
      src={MUSIC}
      loop
      preload="auto"
      onPlay={() => setMusicPlaying(true)}
      onPause={() => setMusicPlaying(false)}
      onEnded={() => setMusicPlaying(false)}
    />
    {opened && <button
      className="sound-toggle"
      aria-label={musicPlaying ? "Pause music" : "Play music"}
      title={musicPlaying ? "Pause music" : "Play music"}
      onClick={() => {
        const audio = audioRef.current;
        if (!audio) return;
        if (!audio.paused) {
          audio.pause();
          setMusicPlaying(false);
        } else {
          audio.muted = false;
          audio.volume = 0.75;
          void audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
        }
      }}
    >{musicPlaying ? <Volume2 /> : <VolumeX />}</button>}

    {opened && navVisible && (
    <nav className="nav-bar"><a className="nav-monogram" href="#top" aria-label="Abhay and Sejal"><img src={AS_LOGO} alt="A and S medical emblem" /></a>
      <div className="nav-links">
        {[["invite", "INVITE"], ["dates", "DATES"], ["album", "ALBUM"], ["events", "EVENTS"], ["venues", "VENUE"]].map(([id, label]) =>
          <a key={id} className={active === id ? "active" : ""} href={`#${id}`}>{label}</a>
        )}
      </div>
    </nav>
    )}

    <section className={`entry ${opened ? "playing" : ""}`} id="top" onClick={open} aria-label="Tap anywhere to open the wedding invitation">
      <img className="entry-poster" src={OPENING_POSTER} alt="" aria-hidden="true" />
      <video ref={videoRef} className={`entry-video entry-video-first ${openingFrameReady ? "frame-ready" : ""} ${continuationActive ? "video-faded" : ""}`} src={OPENING_VIDEO} poster={OPENING_POSTER} playsInline preload="auto" muted controls={false} disablePictureInPicture onPlaying={handleOpeningPlaying} onLoadedData={() => {
        // Leave the decoded first frame paused on screen until the visitor taps.
        if (!openedOnce.current) videoRef.current?.pause();
      }} onEnded={() => {
        const next = continuationVideoRef.current;
        if (!next) return;
        next.currentTime = 0;
        void next.play().then(() => setContinuationActive(true)).catch(() => setContinuationActive(false));
      }} />
      <video ref={continuationVideoRef} className={`entry-video entry-video-next ${continuationActive ? "video-active" : ""}`} src={CONTINUATION_VIDEO} playsInline preload="auto" loop muted controls={false} disablePictureInPicture onError={() => setContinuationActive(false)} />
      {ganeshVisible && <div className="ganesh-blessing" aria-live="polite">॥ ॐ श्री गणेशाय नमः ॥</div>}
      {!opened && <button className="tap-open" onClick={event => { event.stopPropagation(); open(); }}>Tap seal to open</button>}
      {scrollEnabled && <a className="entry-scroll" href="#invite">Scroll down <ArrowDown size={18} /></a>}
    </section>



    <section className="invitation section-ivory" id="invite">
      <div className="invitation-card">
        <div className="ornament-line">✧</div>
        <span className="eyebrow" data-reveal>WITH THE DIVINE BLESSINGS OF</span>
        <p className="grandparents" data-reveal>Mrs. Kanta Tyagi &amp; Dr. Onkar Singh Tyagi</p>
        <span className="sub-label" data-reveal>GRANDPARENTS OF THE GROOM</span>
        <div className="family-copy" data-reveal>
          <h3>Mrs. Nisha Tyagi &amp; Mr. Rajeev Tyagi</h3>
          <p>cordially request the honour of your gracious presence and blessings on the auspicious occasion of the Wedding Celebrations of their beloved son</p>
        </div>
        <h1 className="couple-name" data-reveal>Dr. Abhay</h1>
        <div className="with-heart"><span /><Heart size={15} fill="currentColor" /><em>with</em><span /></div>
        <h1 className="couple-name" data-reveal>Dr. Sejal</h1>
        <p className="bride-parents" data-reveal>Daughter of Mrs. Rajni Tyagi &amp; Mr. Rajeev Kumar Tyagi</p>
        <p className="bride-grandparents" data-reveal>Granddaughter of Mrs. Kanta Tyagi &amp; Mr. Rajendra Kumar Tyagi</p>
        
        <div className="ornament-line bottom">✧</div>
        <p className="invitation-quote" data-reveal>“Join us for days of celebration, cherished traditions, laughter, and unforgettable memories as two hearts begin their forever.”</p>
      </div>
    </section>

    <div className="dates-countdown-group">
    <section className="dates-section" id="dates">
      <div className="section-inner">
        <span className="eyebrow" data-reveal>MARK YOUR CALENDAR</span>
        <h2 className="script-heading" data-reveal>Two beautiful beginnings</h2>
        <div className="date-reveal-wrap" data-reveal>
          <div className="date-pair">
            <DateCard type="ENGAGEMENT" day="17" weekday="SUNDAY" venue="Anand Regency · Hapur" />
            <DateCard type="WEDDING" day="23" weekday="SATURDAY" venue="Saryu Mahal · Jaipur" />
          </div>
        </div>
      </div>
    </section>

    <section className="countdown-section" id="countdown">
      <span className="eyebrow" data-reveal>THE BIG DAY IS APPROACHING</span>
      <Countdown />
    </section>

    </div>
    <section className="memories-section section-ivory" id="album">
      <span className="eyebrow captured-label" data-reveal>CAPTURED MOMENTS</span>
      <h2 className="script-heading gold-script" data-reveal>Glimpses of Love</h2>
      <Gallery />
    </section>

    <section className="events-section" id="events">
      <div className="section-inner">
        <span className="eyebrow" data-reveal>THE CELEBRATIONS</span>
        <h2 className="script-heading" data-reveal>Sacred Timeline</h2>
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

    <div className="rsvp-thankyou-group">
    <section className="rsvp-section" id="rsvp">
      <div className="rsvp-frame">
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
    <section className="thankyou-section" id="thankyou">
      <div className="thankyou-frame" data-reveal>
        <span className="thankyou-ornament">✧</span>
        <h2>Thank You</h2>
        <p>Your presence and blessings are the greatest gift as we step into our new chapter together.</p>
        <img className="thankyou-logo" src={AS_LOGO} alt="A and S medical emblem" />
        <h3>Dr. Abhay <span>&amp;</span> Dr. Sejal</h3>
        <div className="thankyou-hashtag">#Jab_Abhay_met_Sejal</div>
        <div className="thankyou-compliments"><strong>WITH BEST COMPLIMENTS FROM</strong><br />Mrs. Kanta Tyagi &amp; Dr. Onkar Singh Tyagi<br />Mrs. Nisha Tyagi &amp; Mr. Rajeev Tyagi<br /><em>&amp; All Near and Dear Ones</em></div>
        <a className="back-to-top" href="#top">↑ &nbsp; BACK TO TOP</a>
      </div>
    </section>
    </div>

  </main>;
}

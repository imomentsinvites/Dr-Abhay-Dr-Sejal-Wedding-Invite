import { useEffect, useRef, useState } from "react";
import { ArrowDown, MapPin, Phone, Volume2, VolumeX, Menu, X, Heart, Sparkles } from "lucide-react";
import "./styles.css";

const A = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const ENVELOPE = A("images/entry-envelope.webp");
const OPENING_VIDEO = A("videos/opening-video.mp4");
const MUSIC = A("audio/wedding-bg-music.mp3");
const memories = ["memory-1.jpg", "memory-2.jpg", "memory-3.jpg", "memory-4.jpg"];

function useCountdown(target: string) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = window.setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  return [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
}

function Countdown() {
  const values = useCountdown("2027-01-23T17:00:00+05:30");
  return <div className="countdown">{["DAYS", "HOURS", "MINUTES", "SECONDS"].map((label, i) => <div className="count-unit" key={label}><strong>{String(values[i]).padStart(2, "0")}</strong><span>{label}</span></div>)}</div>;
}

function FloralDrift() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      ref.current.style.setProperty("--drift-y", `${progress * 65}px`);
      ref.current.style.setProperty("--drift-rotate", `${progress * 80}deg`);
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="floral-drift" ref={ref} aria-hidden="true"><span>✿</span><span>❀</span><span>✾</span><span>✿</span><span>❁</span><span>✾</span><span>❀</span><span>✿</span></div>;
}

function RevealObserver() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle("is-visible", e.isIntersecting)), { threshold: .12 });
    nodes.forEach(n => observer.observe(n)); return () => observer.disconnect();
  }, []);
  return null;
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [opened, setOpened] = useState(false);
  const [videoDone, setVideoDone] = useState(false);
  const [muted, setMuted] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [active, setActive] = useState("invite");

  useEffect(() => {
    document.body.classList.toggle("locked", !videoDone);
    return () => document.body.classList.remove("locked");
  }, [videoDone]);

  const open = async () => {
    if (opened) return;
    setOpened(true);
    audioRef.current?.play().catch(() => setMuted(true));
    try { await videoRef.current?.play(); } catch { setVideoDone(true); }
  };

  useEffect(() => {
    const ids = ["invite", "dates", "album", "events", "venues", "rsvp"];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: "-35% 0px -55% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [videoDone]);

  return <main className="site">
    <RevealObserver />
    <audio ref={audioRef} src={MUSIC} loop preload="none" muted={muted} />
    {opened && <button className="sound-toggle" aria-label="Toggle music" onClick={() => { const next = !muted; setMuted(next); if (!next) audioRef.current?.play().catch(() => undefined); }} >{muted ? <VolumeX /> : <Volume2 />}</button>}

    <section className={`entry ${opened ? "playing" : ""} ${videoDone ? "finished" : ""}`} id="top">
      <img className="entry-image" src={ENVELOPE} alt="Dr. Abhay and Dr. Sejal wedding invitation envelope" onError={e => (e.currentTarget.style.opacity = "0")} />
      <div className="entry-fallback"><span className="ganesh">ॐ श्री गणेशाय नमः</span><div className="wax-seal">✿</div><p>Dr. Abhay <i>&</i> Dr. Sejal</p></div>
      <video ref={videoRef} className="entry-video" src={OPENING_VIDEO} playsInline preload="metadata" onEnded={() => setVideoDone(true)} onError={() => { if (opened) setVideoDone(true); }} />
      {!opened && <button className="tap-open" onClick={open}><Sparkles size={17} /> TAP SEAL TO OPEN <span>♫</span></button>}
      {opened && <div className="welcome-overlay"><span className="welcome-mantra">✧ ॐ श्री गणेशाय नमः ✧</span><p className="welcome-kicker">WELCOME TO THE ROYAL WEDDING OF</p><h1>Dr. Abhay</h1><span className="welcome-amp">&amp;</span><h1>Dr. Sejal</h1><div className="welcome-date">23 · 01 · 2027 <i>•</i> JAIPUR</div><p className="welcome-venue">Saryu Mahal, Jagatpura, Jaipur</p></div>}
      {videoDone && <a className="entry-scroll" href="#invite">Scroll down <ArrowDown size={19}/></a>}
    </section>

    <nav className="nav-bar"><a className="nav-monogram" href="#top">A<span>&</span>S</a><button className="nav-mobile" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle navigation">{navOpen ? <X/> : <Menu/>}</button><div className={`nav-links ${navOpen ? "show" : ""}`}>{[["invite","INVITATION"],["dates","DATES"],["album","ALBUM"],["events","EVENTS"],["venues","VENUES"],["rsvp","RSVP"]].map(([id,label]) => <a key={id} className={active===id?"active":""} href={`#${id}`} onClick={() => setNavOpen(false)}>{label}</a>)}</div></nav>

    <section className="invitation section-ivory" id="invite">
      <div className="ornament-line">✧</div><span className="eyebrow" data-reveal>WITH THE DIVINE BLESSINGS OF</span>
      <p className="grandparents" data-reveal>Mrs. Kanta Tyagi &amp; Dr. Onkar Singh Tyagi</p><span className="sub-label" data-reveal>GRANDPARENTS OF THE GROOM</span>
      <div className="family-copy" data-reveal><h3>Mrs. Nisha Tyagi &amp; Mr. Rajeev Tyagi</h3><p>cordially request the honour of your gracious presence and blessings on the auspicious occasion of the wedding celebrations of their beloved son</p></div>
      <h1 className="couple-name" data-reveal>Dr. Abhay</h1><div className="with-heart"><span></span><Heart size={15} fill="currentColor"/><em>with</em><span></span></div><h1 className="couple-name" data-reveal>Dr. Sejal</h1>
      <p className="bride-parents" data-reveal>Daughter of Mrs. Rajni Tyagi &amp; Mr. Rajeev Kumar Tyagi</p><div className="ornament-line bottom">✧</div><p className="invitation-quote" data-reveal>Join us for days of celebration, cherished traditions, laughter, and unforgettable memories as two hearts begin their forever.</p>
    </section>

    <section className="dates-section" id="dates"><FloralDrift/><div className="section-inner"><span className="eyebrow" data-reveal>SAVE THE DATE</span><h2 className="script-heading" data-reveal>Two beautiful beginnings</h2>
      <div className="date-pair"><article className="date-card" data-reveal><span className="date-kicker">✧ ENGAGEMENT ✧</span><div className="date-boxes"><div><strong>17</strong><small>SUNDAY</small></div><div><strong>January</strong><small>MONTH</small></div><div><strong>2027</strong><small>YEAR</small></div></div><p className="date-place">Anand Regency · Hapur</p></article><article className="date-card" data-reveal><span className="date-kicker">✧ WEDDING ✧</span><div className="date-boxes"><div><strong>23</strong><small>SATURDAY</small></div><div><strong>January</strong><small>MONTH</small></div><div><strong>2027</strong><small>YEAR</small></div></div><p className="date-place">Saryu Mahal · Jaipur</p></article></div>
      <div className="countdown-panel" data-reveal><h3 className="script-heading">Countdown to Forever</h3><Countdown/></div>
    </div></section>

    <section className="memories-section section-ivory" id="album"><span className="eyebrow" data-reveal>CAPTURED MOMENTS</span><h2 className="script-heading gold-script" data-reveal>Glimpses of Love</h2><h3 className="serif-heading" data-reveal>Our Memories</h3><div className="memories-grid">{memories.map((file,i)=><figure className={`memory memory-${i+1}`} data-reveal key={file}><img src={A(`images/memories/${file}`)} alt={`Dr. Abhay and Dr. Sejal memory ${i+1}`} onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement?.classList.add("empty"); }} /><figcaption>{["A beautiful beginning","Moments to cherish","Together, always","Our story"] [i]}</figcaption></figure>)}</div></section>

    <section className="events-section" id="events"><div className="section-inner"><span className="eyebrow" data-reveal>THE CELEBRATIONS</span><h2 className="script-heading" data-reveal>Our Wedding Festivities</h2>
      <div className="chapter"><div className="chapter-heading" data-reveal><span>CHAPTER I</span><h3 className="script-heading">Engagement</h3><div className="ornament-line">✧</div><p>SUNDAY · 17TH JANUARY 2027</p></div>
        <div className="event-cards"><article className="event-card" data-reveal><span className="event-time">◷ &nbsp;04:00 PM</span><h4>Ring Ceremony</h4><p>Exchange of rings amidst floral showers and melodies.</p><span className="event-index">01</span></article><article className="event-card" data-reveal><span className="event-time">◷ &nbsp;06:00 PM</span><h4>Sagai</h4><p>A cherished family celebration filled with blessings and joy.</p><span className="event-index">02</span></article><article className="event-card" data-reveal><span className="event-time">◷ &nbsp;07:00 PM</span><h4>Dinner</h4><p>An evening of togetherness, delicious food and warm conversations.</p><span className="event-index">03</span></article></div>
        <div className="event-venue" data-reveal><MapPin size={16}/> ANAND REGENCY, HAPUR, UTTAR PRADESH – 245101</div>
      </div>
      <div className="chapter wedding-chapter"><div className="chapter-heading" data-reveal><span>CHAPTER II</span><h3 className="script-heading">The Wedding</h3><div className="ornament-line">✧</div><p>SATURDAY · 23RD JANUARY 2027</p></div>
        <div className="event-cards wedding-cards"><article className="event-card" data-reveal><span className="event-time">◷ &nbsp;05:00 PM</span><h4>Ghurchari</h4><p>A beautiful wedding tradition as the celebrations gather pace.</p><span className="event-index">01</span></article><article className="event-card" data-reveal><span className="event-time">◷ &nbsp;07:00 PM</span><h4>Departure of Baraat</h4><p>The baraat departs from Hotel Mayura Palace towards Saryu Mahal Gate.</p><span className="event-index">02</span></article></div>
        <div className="event-venue" data-reveal><MapPin size={16}/> SARYU MAHAL, JAGATPURA, JAIPUR, RAJASTHAN – 302017</div>
      </div>
    </div></section>

    <section className="venues-section section-ivory" id="venues"><span className="eyebrow" data-reveal>CELEBRATE WITH US</span><h2 className="script-heading gold-script" data-reveal>The Venues</h2><div className="venue-grid"><article className="venue-card" data-reveal><span className="venue-type">ENGAGEMENT</span><h3>Anand Regency</h3><p>Hapur, Uttar Pradesh – 245101</p><a href="https://www.google.com/maps/search/?api=1&query=Anand+Regency+Hapur+Uttar+Pradesh+245101" target="_blank" rel="noreferrer"><MapPin size={15}/> GET DIRECTIONS</a></article><article className="venue-card" data-reveal><span className="venue-type">WEDDING</span><h3>Saryu Mahal</h3><p>Jagatpura, Jaipur, Rajasthan – 302017</p><a href="https://www.google.com/maps/search/?api=1&query=Saryu+Mahal+Jagatpura+Jaipur+Rajasthan+302017" target="_blank" rel="noreferrer"><MapPin size={15}/> GET DIRECTIONS</a></article></div></section>

    <section className="rsvp-section" id="rsvp"><div className="rsvp-frame"><span className="eyebrow" data-reveal>YOUR PRESENCE IS OUR PRESENT</span><h2 className="script-heading" data-reveal>R S V P</h2><p data-reveal>For any details or assistance, please feel free to reach out.</p><div className="rsvp-contacts"><a href="tel:+919897784212"><span><Phone size={17}/></span><strong>Mr. Rajeev Tyagi</strong><small>+91 98977 84212</small></a><a href="tel:+919675551176"><span><Phone size={17}/></span><strong>Mrs. Nisha Tyagi</strong><small>+91 96755 51176</small></a></div><div className="rsvp-bottom">WITH LOVE &amp; BLESSINGS<br/><b>Dr. Abhay &amp; Dr. Sejal</b></div></div></section>
    <footer className="footer">MADE WITH LOVE <Heart size={12} fill="currentColor"/> FOR ABHAY &amp; SEJAL</footer>
  </main>;
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./HomeRedesign.css";

/* PromoGames home — React port of the approved mockup
   (promogames-home-redesign-mockup/index.html). Markup, copy, sections and
   CSS values are the mockup's; only the link targets are wired to real
   routes: Play / Start Playing / game cards -> /arcade, Login -> /login,
   Leaderboard -> /leaderboard. Cookie consent is the global
   components/CookieBanner.jsx, restyled to the mockup's pill + SVG icon. */

const A = "/redesign";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const Gamepad = ({ width = 1.8 }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width}>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <path d="M6 12h4M8 10v4M15 11h.01M18 13h.01" />
  </svg>
);
const Gift = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M20 7h-3.2a3 3 0 1 0-4.8-3 3 3 0 1 0-4.8 3H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1z" />
    <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 7v14" />
  </svg>
);

const MARQUEE = [
  "Play Fast. Win Big.",
  "Every Game Is A Chance To Win.",
  "Compete. Score. Unlock Rewards.",
  "Turn Your Free Time Into Winning Time.",
  "Every Game Played Is A Treat You Give Yourself.",
];

const CHALLENGE_SMALL = [
  { num: "02", name: "Quick Reflex", desc: "React fast. Every millisecond counts.", img: "quick-reflex.webp" },
  { num: "03", name: "Puzzle Rush", desc: "Think quickly. Clear the challenge.", img: "puzzle-rush.webp" },
  { num: "04", name: "Quiz Battle", desc: "Know it? Prove it.", img: "quiz-battle.webp" },
  { num: "05", name: "Lucky Drop", desc: "Take your chance. Catch the reward.", img: "lucky-drop.webp" },
  { num: "06", name: "Tap Challenge", desc: "Tap fast. Climb higher.", img: "tap-challenge.webp" },
];

const PLAYERS = [
  { name: "Arjun K.", score: 48200, account: true, hue: "#b12cff,#7C3AED" },
  { name: "Priya S.", score: 44750, account: true, hue: "#7C3AED,#9210f6" },
  { name: "Rohit V.", score: 41100, account: false, hue: "#9210f6,#610497" },
  { name: "Meera S.", score: 38600, account: true, hue: "#610497,#b12cff" },
  { name: "Kiran P.", score: 35900, account: false, hue: "#b12cff,#610497" },
];

const REWARD_TAGS = ["Real-Time Rewards", "Monthly Winners", "Exclusive Gifts", "Bonus Unlocks", "Daily Surprises"];
const REWARD_CARDS = [
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>),
    title: "Real-Time Rewards", desc: "Earn points and redeem rewards instantly — no waiting, no delays.",
  },
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M8 21h8M12 17v4M6 3h12l-1 7a5 5 0 0 1-10 0L6 3zM6 5H3v2a3 3 0 0 0 3 3M18 5h3v2a3 3 0 0 1-3 3" /></svg>),
    title: "Monthly Winners", desc: "Top scorers every week get exclusive prizes and surprises.",
  },
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20 7h-3.2a3 3 0 1 0-4.8-3 3 3 0 1 0-4.8 3H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1z" /><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 7v14" /></svg>),
    title: "Exclusive Gifts", desc: "Unlock curated gifts and offers only available to top players.",
  },
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 2l2.4 5.9L21 9l-5 4.4L17.5 20 12 16.8 6.5 20 8 13.4 3 9l6.6-1.1z" /></svg>),
    title: "Bonus Unlocks", desc: "Extra bonuses unlock as you play, score, and come back every day.",
  },
  {
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="18" height="18" rx="4" /><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" /><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" /></svg>),
    title: "Daily Surprises", desc: "Log in every day for bonus drops, mystery rewards, and more.",
  },
];

const SHOWCASE = [
  { title: "Quick To Play", desc: "Short interactions that fit naturally into any moment." },
  { title: "Every Play Can Surprise", desc: "Unlock offers, rewards, and campaign moments worth remembering." },
  { title: "Compete. Climb. Win.", desc: "Leaderboards give people a reason to keep coming back." },
];

const STORIES = [
  { quote: "I jumped on during my lunch break and ended up winning a ₹500 voucher in the quiz battle. Never thought a 10-minute game could actually pay off!", author: "Arjun K.", hue: "#b12cff,#7C3AED" },
  { quote: "The leaderboard is addictive. I check it every morning before work — seeing my name climb keeps me coming back for more every single day.", author: "Priya S.", hue: "#7C3AED,#9210f6" },
  { quote: "Scratch cards on PromoGames are the best stress buster. Got an exclusive discount on my favourite brand — totally unexpected and so exciting!", author: "Rohit V.", hue: "#9210f6,#610497" },
  { quote: "My whole family plays spin and win together on weekends. It's become our little tradition — and we've won some great gifts along the way!", author: "Meera S.", hue: "#610497,#b12cff" },
  { quote: "Fast games, real rewards, zero nonsense. PromoGames is the only platform that actually gives back. Won concert tickets last week — unreal!", author: "Kiran P.", hue: "#b12cff,#610497" },
  { quote: "I've tried every gaming app out there — nothing comes close to the reward system here. The surprises keep coming and I keep winning!", author: "Divya R.", hue: "#7C3AED,#b12cff" },
];

const PULL_TIPS = [
  "Pull the trigger to play a quick game!", "Drag me down to start!",
  "Ready to play? Pull down!", "Spin the wheel of rewards!", "Try your luck today!",
];
const BUBBLES = [
  "Check out this week's hottest games!", "Play now and climb the ranks!",
  "Top players win big rewards!", "Tap a game to start playing!", "New games added every week!",
];

const initials = (name) => name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);

export default function HomeRedesign() {
  const reduceRef = useRef(
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const reduce = reduceRef.current;

  const shellRef = useRef(null);
  const barRef = useRef(null);
  const helperRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pullTip, setPullTip] = useState({ text: PULL_TIPS[0], show: false });
  const [bubble, setBubble] = useState({ text: BUBBLES[0], show: false });
  const [lbTab, setLbTab] = useState(0);
  const [rwCur, setRwCur] = useState(0);
  const [rwPaused, setRwPaused] = useState(false);
  const [rwVisible, setRwVisible] = useState(false);
  const rwRef = useRef(null);
  const [slide, setSlide] = useState(0);
  const [story, setStory] = useState(3);

  /* Navbar shrink + scroll progress + helper mascot visibility (mockup) */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (shellRef.current) shellRef.current.classList.toggle("scrolled", y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      if (helperRef.current) helperRef.current.classList.toggle("visible", y > window.innerHeight * 0.72);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Cycling pull-tip + helper bubble lines (mockup timings) */
  useEffect(() => {
    if (reduce) return undefined;
    let tipIdx = 0, bIdx = 0;
    const timers = [];
    const cycle = (lines, idx, set, showMs) => {
      set({ text: lines[idx % lines.length], show: true });
      timers.push(setTimeout(() => set((s) => ({ ...s, show: false })), showMs));
    };
    timers.push(setTimeout(() => cycle(PULL_TIPS, tipIdx++, setPullTip, 3400), 1400));
    const t1 = setInterval(() => cycle(PULL_TIPS, tipIdx++, setPullTip, 3400), 8000);
    timers.push(setTimeout(() => cycle(BUBBLES, bIdx++, setBubble, 3300), 2600));
    const t2 = setInterval(() => cycle(BUBBLES, bIdx++, setBubble, 3300), 7200);
    return () => { timers.forEach(clearTimeout); clearInterval(t1); clearInterval(t2); };
  }, [reduce]);

  /* Rewards carousel auto-advance, only while on screen (mockup) */
  useEffect(() => {
    if (!rwRef.current) return undefined;
    const io = new IntersectionObserver((en) => setRwVisible(en[0].isIntersecting), { rootMargin: "200px" });
    io.observe(rwRef.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduce || rwPaused || !rwVisible) return undefined;
    const t = setInterval(() => {
      if (!document.hidden) setRwCur((c) => (c + 1) % REWARD_CARDS.length);
    }, 3000);
    return () => clearInterval(t);
  }, [reduce, rwPaused, rwVisible, rwCur]);

  /* Mascot showcase + player stories auto-advance (mockup) */
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => { if (!document.hidden) setSlide((s) => (s + 1) % SHOWCASE.length); }, 5500);
    return () => clearInterval(t);
  }, [reduce, slide]);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => { if (!document.hidden) setStory((s) => (s + 1) % STORIES.length); }, 4200);
    return () => clearInterval(t);
  }, [reduce, story]);

  const goGame = () => {
    const el = document.getElementById("cta-final");
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };
  const pullY = useRef(null);
  const pullHandlers = {
    onPointerDown: (e) => { pullY.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); },
    onPointerMove: (e) => {
      if (pullY.current === null) return;
      const dy = Math.max(0, Math.min(e.clientY - pullY.current, 90));
      e.currentTarget.style.transform = `translateY(${dy}px)`;
      if (dy > 72) { pullY.current = null; e.currentTarget.style.transform = ""; goGame(); }
    },
    onPointerUp: (e) => {
      if (pullY.current !== null) { pullY.current = null; e.currentTarget.style.transform = ""; goGame(); }
    },
    onPointerCancel: (e) => { pullY.current = null; e.currentTarget.style.transform = ""; },
    onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goGame(); } },
  };

  const rwPos = (i) => {
    const n = REWARD_CARDS.length;
    let d = (((i - rwCur) % n) + n) % n;
    if (d > n / 2) d -= n;
    return d === 0 ? "center" : d === 1 ? "right1" : d === -1 ? "left1" : d > 0 ? "right2" : "left2";
  };

  const smallCard = (c) => (
    <Link key={c.num} className="ch-card sm-card reveal" to="/arcade" aria-label={`Play ${c.name}`}>
      <span className="ch-art"><img src={`${A}/${c.img}`} alt={`${c.name} game artwork`} loading="lazy" /></span>
      <span className="ch-shade" />
      <span className="sm-num">{c.num}</span>
      <div className="sm-body">
        <h4 className="sm-name">{c.name}</h4>
        <p className="sm-desc">{c.desc}</p>
        <span className="sm-btn">Play <Arrow /></span>
      </div>
    </Link>
  );

  return (
    <div className="pg-home">
      <div className="scroll-bar" ref={barRef} />

      {/* ===== PILL NAVBAR : logo · Play · Leaderboard · Login ===== */}
      <header className="nav-shell" ref={shellRef}>
        <nav className="nav-pill" aria-label="Main">
          <Link className="nav-logo" to="/" aria-label="PromoGames home"
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}>
            <img src={`${A}/logo.png`} alt="PromoGames" width="306" height="70" />
          </Link>
          <ul className="nav-links">
            <li><Link to="/arcade">Play</Link></li>
            <li><Link to="/leaderboard">Leaderboard</Link></li>
          </ul>
          <div className="nav-actions">
            <Link className="btn-login" to="/login">Login</Link>
            <button
              className={`nav-burger${menuOpen ? " open" : ""}`}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span /><span /><span />
            </button>
          </div>
          <div className="pull-trigger" role="button" tabIndex={0}
            aria-label="Pull down to play a quick game" {...pullHandlers}>
            <span className="pull-line" />
            <span className="pull-chev">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
            </span>
            <img className="pull-mascot" src={`${A}/mascot.webp`} alt="" />
          </div>
          <span className={`pull-tip${pullTip.show ? " show" : ""}`}>{pullTip.text}</span>
        </nav>
        <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
          <Link to="/arcade" onClick={() => setMenuOpen(false)}>Play <Arrow /></Link>
          <Link to="/leaderboard" onClick={() => setMenuOpen(false)}>Leaderboard <Arrow /></Link>
        </div>
      </header>

      {/* Sticky helper mascot (desktop, after hero) */}
      <div className="helper" ref={helperRef} aria-hidden="true">
        <span className={`helper-bubble${bubble.show ? " show" : ""}`}>{bubble.text}</span>
        <img src={`${A}/mascot.webp`} alt="" />
      </div>

      {/* ===== HERO ===== */}
      <section className="hero" id="top">
        <picture className="hero-bg">
          <source media="(max-width: 820px)" srcSet={`${A}/hero-mobile.webp`} />
          <img src={`${A}/hero-desktop.webp`} alt="PromoGames mascot leaning on a giant golden PromoCoin" fetchPriority="high" />
        </picture>
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">
              <Gamepad />
              Gaming That Rewards You
            </span>
            <h1><span className="line">Quick Games</span> <span className="accent">Real Rewards</span></h1>
            <p className="hero-sub">Play exciting quick games, climb the leaderboard, and unlock real-time rewards every day.</p>
          </div>
          <div className="hero-actions">
            <Link className="btn-primary" to="/arcade">Start Playing <Arrow /></Link>
          </div>
          <div className="hero-stats">
            <div className="hst"><span className="hst-n">20+</span><span className="hst-l">Games Played</span></div>
            <div className="hst"><span className="hst-n">50+</span><span className="hst-l">Rewards Claimed</span></div>
            <div className="hst"><span className="hst-n">10+</span><span className="hst-l">Daily Players</span></div>
            <div className="hst"><span className="hst-n">10+</span><span className="hst-l">Active Games</span></div>
          </div>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((r) => MARQUEE.map((t) => (
            <span className="marquee-item" key={`${r}-${t}`}><i />{t}</span>
          )))}
        </div>
      </div>

      {/* ===== TRENDING NOW ===== */}
      <section className="trending" id="trending">
        <div className="wrap">
          <div className="reveal">
            <p className="kicker">Trending Now</p>
            <h2 className="h2">Top Games This Week</h2>
            <p className="section-sub">Play brand games from our partners — live &amp; free</p>
          </div>
          <div className="trend-item reveal">
            <span className="trend-rank">1</span>
            <Link className="trend-card" to="/arcade" aria-label="Play What's Your Third Rush Mood?">
              <span className="trend-art">
                <img src={`${A}/third-rush.webp`} alt="What's Your Third Rush Mood? game artwork" loading="lazy" />
                <span className="trend-badge">Quiz</span>
              </span>
              <div className="trend-body">
                <h3>What&rsquo;s Your Third Rush Mood?</h3>
                <span className="trend-plays">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z" /></svg>
                  77 plays
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PICK YOUR CHALLENGE : featured + five cards ===== */}
      <section className="section" id="games">
        <div className="wrap">
          <div className="challenge-head reveal">
            <div>
              <p className="kicker">Game Experiences</p>
              <h2 className="h2">Pick Your<br /><span className="accent">Challenge</span></h2>
            </div>
            <p className="challenge-copy">Interactive games built to turn attention into participation.</p>
          </div>
          <div className="challenge-grid">
            <Link className="ch-card feat-card reveal" to="/arcade" aria-label="Play Spin & Win">
              <span className="ch-art"><img src={`${A}/spin-win.webp`} alt="Spin & Win game artwork" loading="lazy" /></span>
              <span className="ch-shade" />
              <span className="feat-top"><span className="feat-num">01</span><span className="feat-pill">Featured</span></span>
              <div className="feat-body">
                <h3 className="feat-name">Spin &amp; Win</h3>
                <p className="feat-desc">Spin. Win. Unlock the reward.</p>
                <span className="feat-btn">Play Now <Arrow /></span>
              </div>
            </Link>
            <div className="right-grid">
              <div className="right-top">{CHALLENGE_SMALL.slice(0, 2).map(smallCard)}</div>
              <div className="right-bottom">{CHALLENGE_SMALL.slice(2).map(smallCard)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS + LEADERBOARD ===== */}
      <section className="section how" id="how">
        <div className="wrap">
          <div className="hw-head reveal">
            <span className="hw-pill"><i />HOW IT WORKS<i /></span>
            <h2 className="h2">Play. <span className="accent">Score.</span> Win.</h2>
            <p className="section-sub">Three simple steps stand between you and your next reward.</p>
          </div>
          <div className="steps">
            <article className="step reveal">
              <span className="step-num">01</span>
              <div className="step-icon"><Gamepad /></div>
              <div><h3>Choose A Game</h3><p>Jump into fun quick games anytime, anywhere.</p></div>
            </article>
            <article className="step reveal">
              <span className="step-num">02</span>
              <div className="step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 6.9L12 17.3 5.7 20.8l1.7-6.9-5.4-4.7 7.1-.6z" /></svg>
              </div>
              <div><h3>Earn Points</h3><p>Score higher and move up the leaderboard with every play.</p></div>
            </article>
            <article className="step reveal">
              <span className="step-num">03</span>
              <div className="step-icon"><Gift /></div>
              <div><h3>Unlock Rewards</h3><p>Top players win exciting gifts, rewards, and exclusive surprises.</p></div>
            </article>
          </div>

          <div className="lb-board reveal" id="leaderboard">
            <div>
              <div className="lb-top">
                <div className="lb-tabs" role="tablist" aria-label="Leaderboard period">
                  {["Top Scorers", "This Month", "All Time"].map((t, i) => (
                    <button key={t} type="button" className={`lb-tab${lbTab === i ? " active" : ""}`}
                      onClick={() => setLbTab(i)}>{t}</button>
                  ))}
                </div>
                <span className="lb-live"><i />Updated in real-time</span>
              </div>
              <div>
                {PLAYERS.map((p, i) => (
                  <div className="lb-row" key={p.name}>
                    <span className={`lb-rank${i < 3 ? ` r${i + 1}` : ""}`}>{i + 1}</span>
                    <span className="lb-avatar" style={{ background: `linear-gradient(135deg,${p.hue})` }}>{initials(p.name)}</span>
                    <span className="lb-name">
                      {p.name}
                      {p.account && (
                        <span className="lb-badge">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                          ACCOUNT
                        </span>
                      )}
                    </span>
                    <span className="lb-score">{p.score.toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lb-mascot">
              <img src={`${A}/mascot-trophy.webp`} alt="PromoGames mascot celebrating with a trophy" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== REWARDS ===== */}
      <section className="section" id="rewards">
        <div className="wrap">
          <div className="center-head reveal">
            <p className="kicker">Rewards</p>
            <h2 className="h2">Every Play Feels<br />Rewarding</h2>
            <p className="section-sub">Play games and unlock exciting gifts, cashback, coupons, exclusive offers, and surprise rewards.</p>
          </div>
          <div className="tags reveal">
            {REWARD_TAGS.map((t, i) => (
              <button key={t} type="button" className={`tag${rwCur === i ? " active" : ""}`}
                onClick={() => setRwCur(i)}>{t}</button>
            ))}
          </div>
          <div className="rwc reveal" ref={rwRef}
            onMouseEnter={() => setRwPaused(true)} onMouseLeave={() => setRwPaused(false)}>
            {REWARD_CARDS.map((c, i) => (
              <article key={c.title} className="rcard" data-pos={rwPos(i)}
                onClick={() => { if (i !== rwCur) setRwCur(i); }}>
                <span className="ric">{c.icon}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <span className="rcard-bar"><i key={rwPos(i) === "center" ? `c${rwCur}` : "x"} /></span>
              </article>
            ))}
          </div>
          <div className="rwc-nav">
            <button className="rwc-btn" type="button" aria-label="Previous reward"
              onClick={() => setRwCur((c) => (c - 1 + REWARD_CARDS.length) % REWARD_CARDS.length)}>&#8249;</button>
            <div className="rwc-dots">
              {REWARD_CARDS.map((c, i) => (
                <button key={c.title} type="button" className={`rwc-dot${rwCur === i ? " active" : ""}`}
                  aria-label={`Show reward ${i + 1}`} onClick={() => setRwCur(i)} />
              ))}
            </div>
            <button className="rwc-btn" type="button" aria-label="Next reward"
              onClick={() => setRwCur((c) => (c + 1) % REWARD_CARDS.length)}>&#8250;</button>
          </div>
        </div>
      </section>

      {/* ===== WHY PROMOGAMES ===== */}
      <section className="section how" id="why">
        <div className="wrap">
          <div className="why-grid">
            <div className="reveal">
              <p className="kicker">Play &bull; Engage &bull; Reward</p>
              <h2 className="h2">Why Audiences<br />Love <span className="accent">PromoGames</span></h2>
              <p className="section-sub" style={{ marginBottom: 34 }}>Fast interactions, instant feedback, rewards, and fresh challenges keep every campaign engaging.</p>
              {[
                ["01", "Quick To Start", "Simple experiences anyone can jump into instantly."],
                ["02", "Rewards That Matter", "Give people a reason to participate and return."],
                ["03", "Fresh Every Time", "New challenges keep engagement from feeling repetitive."],
                ["04", "Built To Compete", "Scores, rankings, and social play make campaigns more exciting."],
                ["05", "Easy To Revisit", "Short experiences make it natural to come back again."],
              ].map(([num, title, desc]) => (
                <div className="why-row" key={num}>
                  <span className="why-num">{num}</span>
                  <div><h3>{title}</h3><p>{desc}</p></div>
                </div>
              ))}
            </div>
            <div className="showcase reveal">
              <div className="showcase-art">
                <img src={`${A}/mascot.webp`} alt="PromoGames mascot" loading="lazy"
                  style={{ transform: `translateY(${slide * -6}px) scale(${1 + slide * 0.03})` }} />
              </div>
              <div className="showcase-controls">
                <button className="sc-arrow" type="button" aria-label="Previous slide"
                  onClick={() => setSlide((s) => (s - 1 + SHOWCASE.length) % SHOWCASE.length)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                </button>
                <button className="sc-arrow" type="button" aria-label="Next slide"
                  onClick={() => setSlide((s) => (s + 1) % SHOWCASE.length)}>
                  <Arrow />
                </button>
                <span className="sc-count">
                  <span>0{slide + 1}</span>
                  <span className="sc-line"><i style={{ width: `${((slide + 1) / SHOWCASE.length) * 100}%` }} /></span>
                  <span>03</span>
                </span>
              </div>
              <div className="showcase-caption">
                <h3>{SHOWCASE[slide].title}</h3>
                <p>{SHOWCASE[slide].desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PLAYER STORIES ===== */}
      <section className="section" id="testimonials">
        <div className="wrap">
          <div className="center-head reveal">
            <p className="kicker">Player Stories</p>
            <h2 className="h2">Real Players.<br />Real Wins.</h2>
            <p className="section-sub">Don&rsquo;t just take our word for it — hear from players who&rsquo;ve already started winning.</p>
          </div>
          <div className="story-card reveal">
            <div className="story-art">
              <span className="story-avatar" style={{ background: `linear-gradient(135deg,${STORIES[story].hue})` }}>
                {initials(STORIES[story].author)}
              </span>
            </div>
            <div className="story-main">
              <div key={story} className="fade-swap">
                <blockquote>{STORIES[story].quote}</blockquote>
                <p className="story-author">{STORIES[story].author}</p>
              </div>
              <div className="story-nav">
                <button type="button" aria-label="Previous story"
                  onClick={() => setStory((s) => (s - 1 + STORIES.length) % STORIES.length)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg>
                </button>
                <button type="button" aria-label="Next story"
                  onClick={() => setStory((s) => (s + 1) % STORIES.length)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ARKANOID CTA GAME ===== */}
      <ArkanoidSection />

      <div className="mobile-cta">
        <Link className="btn-primary" to="/arcade">Play Now <Arrow /></Link>
        <Link className="btn-ghost" to="/leaderboard">Start Winning <Arrow /></Link>
      </div>

      {/* ===== FOOTER ===== */}
      <footer id="contact">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <p className="foot-tagline">Play Everyday. Win Everyday.</p>
              <Link to="/" aria-label="PromoGames home"
                onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}>
                <img className="foot-logo" src={`${A}/logo.png`} alt="PromoGames" width="306" height="70" />
              </Link>
              <p className="foot-desc">Quick games, real rewards, and a leaderboard that keeps you coming back. Your reward journey starts here.</p>
              <div className="socials">
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-13h4v2a6 6 0 0 1 2-2z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
                <a href="https://www.facebook.com/profile.php?id=61579982040453" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
                </a>
                <a href="#contact" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4l16 16M20 4L4 20" /></svg>
                </a>
                <a href="#contact" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9l5 3-5 3z" /></svg>
                </a>
              </div>
            </div>
            <div>
              <p className="foot-title">Quick Links</p>
              <nav className="foot-links" aria-label="Quick links">
                <Link to="/arcade">Play Now</Link>
                <Link to="/leaderboard">Leaderboard</Link>
                <Link to="/business">Business</Link>
                <Link to="/login">Log In</Link>
                <Link to="/company">Company</Link>
              </nav>
            </div>
            <div>
              <p className="foot-title">Get in Touch</p>
              <div className="foot-contact">
                <a href="tel:+916366870248">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" /></svg>
                  +91 6366 870 248
                </a>
                <a href="mailto:play@promogames.in">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
                  play@promogames.in
                </a>
              </div>
            </div>
          </div>
          <div className="foot-bar">
            <p>&copy; 2026 Promogames. Fun Games. Exciting Gifts.</p>
            <nav aria-label="Legal">
              <Link to="/terms">Terms &amp; Conditions</Link><span>|</span><Link to="/privacy">Privacy Policy</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Arkanoid CTA — the mockup's playable brick-breaker, ported 1:1. */
function ArkanoidSection() {
  const canvasRef = useRef(null);
  const scoreRef = useRef(null);
  const hintRef = useRef(null);
  const resetRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const scoreEl = scoreRef.current;
    const hintEl = hintRef.current;
    let W = 0, H = 0, raf = null, running = false;
    const ROW_COLORS = ["#f5c842", "#e879f9", "#c040ff", "#9210f6", "#7C3AED", "#610497"];
    let game = null;

    function buildBricks() {
      const cols = W < 560 ? 7 : 10, rows = 6, gap = 8;
      const side = Math.max(18, W * 0.06);
      const bw = (W - side * 2 - gap * (cols - 1)) / cols;
      const bh = W < 560 ? 21 : 24, topY = W < 560 ? 168 : 182;
      const bricks = [];
      for (let rI = 0; rI < rows; rI++)
        for (let cI = 0; cI < cols; cI++)
          bricks.push({ x: side + cI * (bw + gap), y: topY + rI * (bh + gap), w: bw, h: bh, color: ROW_COLORS[rI], alive: true });
      return bricks;
    }
    function resetGame() {
      const pw = Math.max(84, Math.min(W * 0.16, 132));
      game = {
        bricks: buildBricks(), score: 0, launched: false, won: false,
        paddle: { x: W / 2 - pw / 2, y: H - 64, w: pw, h: 14 },
        ball: { x: W / 2, y: H - 78, r: 9, dx: 0, dy: 0 },
        particles: [],
      };
      if (scoreEl) scoreEl.textContent = "0";
      if (hintEl) hintEl.textContent = "Tap to launch";
      draw();
    }
    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!game) resetGame();
      else { game.paddle.y = H - 64; if (!game.launched) stickBall(); draw(); }
    }
    function stickBall() {
      game.ball.x = game.paddle.x + game.paddle.w / 2;
      game.ball.y = game.paddle.y - game.ball.r - 2;
    }
    function launch() {
      if (!game || game.launched || game.won) return;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.7;
      const speed = Math.max(4.6, H / 110);
      game.ball.dx = Math.cos(angle) * speed;
      game.ball.dy = Math.sin(angle) * speed;
      game.launched = true;
      if (hintEl) hintEl.textContent = "Break them all";
      if (!running) { running = true; raf = requestAnimationFrame(loop); }
    }
    function burst(x, y, color) {
      for (let i = 0; i < 12; i++) {
        const a = Math.random() * Math.PI * 2, v = 1 + Math.random() * 2.6;
        game.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, size: 1.6 + Math.random() * 2.4, color });
      }
    }
    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      game.bricks.forEach((b) => {
        if (!b.alive) return;
        ctx.save();
        ctx.shadowColor = b.color; ctx.shadowBlur = 12;
        ctx.fillStyle = b.color;
        roundRect(b.x, b.y, b.w, b.h, 7); ctx.fill();
        ctx.restore();
        ctx.fillStyle = "rgba(255,255,255,.28)";
        roundRect(b.x + 3, b.y + 3, b.w - 6, 7, 4); ctx.fill();
      });
      game.particles.forEach((p) => {
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
      const pd = game.paddle;
      ctx.save();
      ctx.shadowColor = "#c040ff"; ctx.shadowBlur = 18;
      const grad = ctx.createLinearGradient(pd.x, 0, pd.x + pd.w, 0);
      grad.addColorStop(0, "#610497"); grad.addColorStop(0.5, "#c040ff"); grad.addColorStop(1, "#610497");
      ctx.fillStyle = grad;
      roundRect(pd.x, pd.y, pd.w, pd.h, 7); ctx.fill();
      ctx.restore();
      const bl = game.ball;
      ctx.save();
      ctx.shadowColor = "#f5c842"; ctx.shadowBlur = 20;
      const bg = ctx.createRadialGradient(bl.x - 3, bl.y - 3, 1, bl.x, bl.y, bl.r + 2);
      bg.addColorStop(0, "#fff7d6"); bg.addColorStop(0.55, "#f5c842"); bg.addColorStop(1, "#d99a16");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(bl.x, bl.y, bl.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      if (game.won) {
        ctx.fillStyle = "#fff";
        ctx.font = "400 44px 'Bebas Neue', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("YOU WIN!", W / 2, H / 2 + 70);
      }
    }
    function step() {
      const bl = game.ball, pd = game.paddle;
      if (game.launched) {
        bl.x += bl.dx; bl.y += bl.dy;
        if (bl.x < bl.r) { bl.x = bl.r; bl.dx = Math.abs(bl.dx); }
        if (bl.x > W - bl.r) { bl.x = W - bl.r; bl.dx = -Math.abs(bl.dx); }
        if (bl.y < bl.r + 4) { bl.y = bl.r + 4; bl.dy = Math.abs(bl.dy); }
        if (bl.dy > 0 && bl.y + bl.r >= pd.y && bl.y - bl.r <= pd.y + pd.h &&
            bl.x >= pd.x - bl.r && bl.x <= pd.x + pd.w + bl.r) {
          const rel = (bl.x - (pd.x + pd.w / 2)) / (pd.w / 2);
          const speed = Math.min(Math.hypot(bl.dx, bl.dy) * 1.02, 9);
          const ang = -Math.PI / 2 + rel * 1.05;
          bl.dx = Math.cos(ang) * speed;
          bl.dy = Math.sin(ang) * speed;
          bl.y = pd.y - bl.r - 1;
        }
        for (let i = 0; i < game.bricks.length; i++) {
          const b = game.bricks[i];
          if (!b.alive) continue;
          if (bl.x + bl.r > b.x && bl.x - bl.r < b.x + b.w &&
              bl.y + bl.r > b.y && bl.y - bl.r < b.y + b.h) {
            b.alive = false;
            game.score += 10;
            if (scoreEl) scoreEl.textContent = game.score;
            burst(b.x + b.w / 2, b.y + b.h / 2, b.color);
            const overlapX = Math.min(bl.x + bl.r - b.x, b.x + b.w - (bl.x - bl.r));
            const overlapY = Math.min(bl.y + bl.r - b.y, b.y + b.h - (bl.y - bl.r));
            if (overlapX < overlapY) bl.dx = -bl.dx; else bl.dy = -bl.dy;
            break;
          }
        }
        if (game.bricks.every((b) => !b.alive)) {
          game.won = true; game.launched = false;
          if (hintEl) hintEl.textContent = "You cleared the board";
        }
        if (bl.y - bl.r > H) {
          game.launched = false;
          if (hintEl) hintEl.textContent = "Tap to launch again";
          stickBall();
        }
      } else if (!game.won) stickBall();
      game.particles = game.particles.filter((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.life -= 0.03;
        return p.life > 0;
      });
    }
    function loop() {
      step(); draw();
      if (game.launched || game.particles.length) raf = requestAnimationFrame(loop);
      else running = false;
    }
    function movePaddle(clientX) {
      const rect = canvas.getBoundingClientRect();
      const x = (clientX - rect.left) * (W / rect.width);
      game.paddle.x = Math.max(0, Math.min(W - game.paddle.w, x - game.paddle.w / 2));
      if (!game.launched) { stickBall(); draw(); }
    }
    const onMove = (e) => movePaddle(e.clientX);
    const onDown = (e) => { movePaddle(e.clientX); launch(); };
    const onReset = () => { cancelAnimationFrame(raf); running = false; resetGame(); };
    let resizeTimer = null;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const wasLaunched = game && game.launched;
        resize();
        if (!wasLaunched) resetGame();
      }, 180);
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    if (resetRef.current) resetRef.current.addEventListener("click", onReset);
    window.addEventListener("resize", onResize);
    resize();
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      if (resetRef.current) resetRef.current.removeEventListener("click", onReset);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="arkanoid" id="cta-final">
      <div className="arkanoid-head">
        <h2>Ready To <span className="accent">Play &amp; Win?</span></h2>
      </div>
      <div className="arkanoid-hud">
        <span className="hud-chip"><img src={`${A}/promocoin.webp`} alt="" />Score <span ref={scoreRef}>0</span></span>
        <span className="hud-chip" ref={hintRef}>Tap to launch</span>
      </div>
      <canvas id="arkCanvas" ref={canvasRef}
        aria-label="Arkanoid brick breaker game. Move the paddle with your mouse or finger, tap to launch the ball." />
      <button className="ark-reset" ref={resetRef} type="button">Restart Game</button>
    </section>
  );
}

import { useState, useEffect, useRef, useCallback } from "react";

const C = {
  bg: "#060a12",
  bgCard: "#0b1019",
  bgCard2: "#0f1622",
  a1: "#00f5d4",
  a2: "#9b5de5",
  a3: "#f72585",
  a4: "#ffd166",
  text: "#e8f4fd",
  muted: "#5a7a96",
  border: "rgba(0,245,212,0.12)",
};

const SKILLS = [
  { name: "JavaScript", level: 88, color: "#3178C6", icon: "JS" },
  { name: "TypeScript", level: 88, color: "#3178C6", icon: "TS" },
  { name: "Node.js", level: 85, color: "#8CC84B", icon: "⬡" },
  { name: "React", level: 92, color: "#61DAFB", icon: "⚛" },
  { name: "Express", level: 80, color: "#8CC84B", icon: "🚂" },
  { name: "Python", level: 80, color: "#FFD43B", icon: "🐍" },
  { name: "Numpy", level: 75, color: "#FFD43B", icon: "📊" },
  { name: "Pandas", level: 78, color: "#150458", icon: "🐼" },
  { name: "Matplotlib", level: 70, color: "#11557C", icon: "📈" },
  { name: "Scikit-learn", level: 72, color: "#F7931E", icon: "🤖" },
  { name: "FastAPI", level: 82, color: "#009688", icon: "🚀" },
  { name: "SQL", level: 80, color: "#4479A1", icon: "🗄" },
  { name: "MongoDB", level: 78, color: "#47A248", icon: "🍃" }
];

const PROJECTS = [
  { title: "Movie Recommendation System", desc: "A system for recommending movies based on user preferences and viewing history.", tags: ["Python", "Machine Learning", "Cosine Similarity", "Streamlit", "FastAPI",], color: "#00f5d4", accent: "#9b5de5", icon: "⬡", year: "2026", link: "https://movie-recommendation-system-1-jk91.onrender.com/"},
  { title: "Next Word Prediction", desc: "A machine learning model for predicting the next word in a sentence.", tags: ["Python", "Machine Learning", "RNN", "LSTM", "Streamlit", "FastAPI"], color: "#9b5de5", accent: "#f72585", icon: "◈", year: "2026", link: "https://next-word-prediction-dhv6.onrender.com/"},
  { title: "Network Packet Analyzer", desc: "A tool for analyzing network packets in real-time.", tags: ["Python", "Scapy", "WebSockets", "FastAPI", "React", "Chart.js"], color: "#f72585", accent: "#00f5d4", icon: "◎", year: "2026"},
  { title: "Churn Prediction", desc: "A machine learning model for predicting customer churn.", tags: ["Python", "Machine Learning", "Scikit-learn", "Streamlit", "FastAPI"], color: "#ffd166", accent: "#9b5de5", icon: "◬", year: "2026"},
];

const EXPERIENCE = [
  { role: "Student Research Associate", company: "Virtual Labs, IIT Kanpur", period: "Dec 2025", desc: "Developed Simulation for Chemistry Lab Virtualization. Used by 10,000+ students for their coursework.", color: "#00f5d4" },
  { role: "Full-Stack Intern", company: "Infosys Springboard", period: "Aug 2025 – Oct 2025", desc: "Created an intuitive web platform for journey management. This project involved designing a user-friendly interface and implementing the complete frontend experience.",color: "#9b5de5" },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: "◎",
    color: C.a1,
    url: "https://github.com/mayankrajput5455"
  },
  {
    name: "LinkedIn",
    icon: "◈",
    color: C.a2,
    url: "https://linkedin.com/in/mayank5455"
  },
  {
    name: "LeetCode",
    icon: "⬡",
    color: C.a3,
    url: "https://leetcode.com/u/mayankrajput5455/"
  },
  {
    name: "Portfolio",
    icon: "◬",
    color: C.a4,
    url: "https://my-portfolio-blush-mu-68.vercel.app/"
  }
];
// ─── PARTICLE FIELD ────────────────────────────────────────────────
function ParticleField() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const pts = useRef([]);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 140; i++) {
      pts.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.8 + 0.3,
        alpha: Math.random() * 0.4 + 0.08,
        hue: Math.random() > 0.5 ? "#00f5d4" : "#9b5de5",
      });
    }

    const onMouseMove = (e) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", onMouseMove);

    const draw = () => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      pts.current.forEach((p) => {
        const mx = mouse.current.x - p.x, my = mouse.current.y - p.y;
        const md = Math.sqrt(mx * mx + my * my);
        if (md < 120) { p.vx -= mx / md * 0.04; p.vy -= my / md * 0.04; }
        p.vx *= 0.99; p.vy *= 0.99;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.hue + (Math.floor(p.alpha * 255)).toString(16).padStart(2, "0");
        ctx.fill();
      });
      for (let i = 0; i < pts.current.length; i++) {
        for (let j = i + 1; j < pts.current.length; j++) {
          const a = pts.current[i], b = pts.current[j];
          const dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,245,212,${0.06 * (1 - d / 110)})`;
            ctx.lineWidth = 0.4;
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); window.removeEventListener("mousemove", onMouseMove); };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }} />;
}

// ─── 3D GRID FLOOR ─────────────────────────────────────────────────
function GridFloor({ color = "#00f5d4", opacity = 0.06 }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <div style={{
        position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "200%", height: "60%",
        backgroundImage: `linear-gradient(${color}${Math.round(opacity * 255).toString(16).padStart(2,"0")} 1px, transparent 1px), linear-gradient(90deg, ${color}${Math.round(opacity * 255).toString(16).padStart(2,"0")} 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
        transform: "translateX(-50%) perspective(400px) rotateX(70deg)",
        transformOrigin: "bottom center",
        maskImage: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 80%)",
        WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 80%)",
      }} />
    </div>
  );
}

// ─── FLOATING 3D CUBE ──────────────────────────────────────────────
function Cube3D({ size = 100, color1 = "#00f5d4", color2 = "#9b5de5" }) {
  const [rot, setRot] = useState({ x: 20, y: 45 });
  useEffect(() => {
    let frame;
    const animate = () => {
      setRot(r => ({ x: r.x + 0.18, y: r.y + 0.28 }));
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);
  const s = size;
  const h = s / 2;
  const faces = [
    { transform: `translateZ(${h}px)`, bg: color1 + "22", border: color1 },
    { transform: `translateZ(-${h}px) rotateY(180deg)`, bg: color2 + "22", border: color2 },
    { transform: `translateX(-${h}px) rotateY(-90deg)`, bg: color1 + "18", border: color1 },
    { transform: `translateX(${h}px) rotateY(90deg)`, bg: color2 + "18", border: color2 },
    { transform: `translateY(-${h}px) rotateX(90deg)`, bg: color1 + "15", border: color1 },
    { transform: `translateY(${h}px) rotateX(-90deg)`, bg: color2 + "15", border: color2 },
  ];
  return (
    <div style={{ width: s, height: s, perspective: 600, perspectiveOrigin: "50% 50%" }}>
      <div style={{ width: s, height: s, position: "relative", transformStyle: "preserve-3d", transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}>
        {faces.map((f, i) => (
          <div key={i} style={{ position: "absolute", inset: 0, transform: f.transform, background: f.bg, border: `1px solid ${f.border}55`, boxSizing: "border-box" }} />
        ))}
      </div>
    </div>
  );
}

// ─── 3D TILT CARD ──────────────────────────────────────────────────
function Tilt({ children, style = {}, glow = C.a1, depth = 14 }) {
  const ref = useRef(null);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [hov, setHov] = useState(false);
  const onMove = useCallback((e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    setRot({ x: -((e.clientY - cy) / (r.height / 2)) * depth, y: ((e.clientX - cx) / (r.width / 2)) * depth });
  }, [depth]);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseEnter={() => setHov(true)} onMouseLeave={() => { setRot({ x: 0, y: 0 }); setHov(false); }}
      style={{
        transform: `perspective(900px) rotateX(${rot.x}deg) rotateY(${rot.y}deg) translateZ(${hov ? 22 : 0}px)`,
        transition: hov ? "transform 0.04s" : "transform 0.7s cubic-bezier(.23,1,.32,1)",
        background: C.bgCard, borderRadius: 20,
        border: `1px solid ${hov ? glow + "66" : C.border}`,
        boxShadow: hov ? `0 40px 80px rgba(0,0,0,0.6), 0 0 50px ${glow}20, inset 0 1px 0 ${glow}33` : `0 10px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)`,
        position: "relative", overflow: "hidden", ...style,
      }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: hov ? `radial-gradient(ellipse at 50% -10%, ${glow}12 0%, transparent 65%)` : "none", pointerEvents: "none", transition: "all 0.3s" }} />
      {children}
    </div>
  );
}

// ─── SECTION HEADER ────────────────────────────────────────────────
function SectionHeader({ label, title, accent, sub, centered = false }) {
  return (
    <div style={{ textAlign: centered ? "center" : "left", marginBottom: 64 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: centered ? "center" : "flex-start", marginBottom: 20 }}>
        <div style={{ width: 28, height: 1, background: accent }} />
        <span style={{ color: accent, fontSize: 11, letterSpacing: "0.24em", fontFamily: "monospace", fontWeight: 600 }}>{label}</span>
        <div style={{ width: 28, height: 1, background: accent }} />
      </div>
      <h2 style={{ fontSize: "clamp(38px,5.5vw,64px)", fontWeight: 800, color: C.text, letterSpacing: "-0.03em", lineHeight: 1.05, margin: "0 0 16px" }}>{title}</h2>
      {sub && <p style={{ fontSize: 17, color: C.muted, maxWidth: 500, margin: centered ? "0 auto" : 0, lineHeight: 1.7 }}>{sub}</p>}
    </div>
  );
}

// ─── NAVBAR ────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 40);
      const sections = ["hero", "about", "skills", "projects", "experience", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  const items = [["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Experience", "experience"], ["Contact", "contact"]];
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, padding: "16px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", background: scrolled ? "rgba(6,10,18,0.9)" : "transparent", backdropFilter: scrolled ? "blur(24px)" : "none", borderBottom: scrolled ? `1px solid ${C.border}` : "none", transition: "all 0.4s" }}>
      <div style={{ fontWeight: 900, fontSize: 20, letterSpacing: "-0.03em", color: C.text }}>
        Mayank<span style={{ background: `linear-gradient(135deg,${C.a1},${C.a2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Singh</span>
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        {items.map(([label, id]) => (
          <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
            style={{ background: active === id ? `${C.a1}18` : "transparent", border: active === id ? `1px solid ${C.a1}44` : "1px solid transparent", color: active === id ? C.a1 : C.muted, fontSize: 13, fontWeight: 500, cursor: "pointer", padding: "7px 16px", borderRadius: 50, letterSpacing: "0.02em", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.color = C.a1; e.currentTarget.style.background = `${C.a1}14`; }}
            onMouseLeave={e => { e.currentTarget.style.color = active === id ? C.a1 : C.muted; e.currentTarget.style.background = active === id ? `${C.a1}18` : "transparent"; }}
          >{label}</button>
        ))}
      </div>
    </nav>
  );
}

// ─── HERO SECTION ──────────────────────────────────────────────────
function HeroSection() {
  const [tick, setTick] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 75);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const h = (e) => setMousePos({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  const roles = ["Full-Stack Engineer", "Creative Developer", "Data Scientist"];
  const roleIndex = Math.floor(tick / 32) % roles.length;
  const displayed = roles[roleIndex].slice(0, tick % 32);

  const parallaxX = mousePos.x * 20;
  const parallaxY = mousePos.y * 15;

  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 48px 60px", position: "relative", overflow: "hidden" }}>
      <GridFloor color={C.a1} opacity={0.05} />

      {/* Floating geometry */}
      <div style={{ position: "absolute", right: "6%", top: "50%", transform: `translate(${parallaxX}px, calc(-50% + ${parallaxY}px))`, transition: "transform 0.1s ease-out", pointerEvents: "none" }}>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", inset: -60, borderRadius: "50%", background: `radial-gradient(circle, ${C.a2}18 0%, transparent 70%)`, animation: "breathe 5s ease-in-out infinite" }} />
          <Cube3D size={160} color1={C.a1} color2={C.a2} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 200, height: 200, borderRadius: "50%", border: `1px solid ${C.a1}22`, animation: "spin 18s linear infinite", pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 260, height: 260, borderRadius: "50%", border: `1px solid ${C.a2}18`, animation: "spin 26s linear infinite reverse", pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 340, height: 340, borderRadius: "50%", border: `1px dashed ${C.a1}10`, animation: "spin 40s linear infinite", pointerEvents: "none" }} />
        </div>
      </div>

      {/* Small floating cubes */}
      {[{ top: "20%", left: "4%", size: 36, delay: 0 }, { top: "70%", left: "3%", size: 24, delay: 1.5 }, { top: "30%", right: "22%", size: 20, delay: 0.8 }].map((pos, i) => (
        <div key={i} style={{ position: "absolute", ...pos, opacity: 0.5, animation: `float ${3 + i}s ease-in-out infinite ${pos.delay}s`, pointerEvents: "none" }}>
          <Cube3D size={pos.size} color1={i % 2 === 0 ? C.a1 : C.a3} color2={C.a2} />
        </div>
      ))}

      <div style={{ maxWidth: 680, position: "relative", zIndex: 2 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 16px 6px 8px", borderRadius: 50, background: `${C.a1}12`, border: `1px solid ${C.a1}33`, marginBottom: 28 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.a1, boxShadow: `0 0 10px ${C.a1}` }} />
          <span style={{ color: C.a1, fontSize: 12, letterSpacing: "0.16em", fontFamily: "monospace" }}>AVAILABLE FOR WORK</span>
        </div>

        <h1 style={{ fontSize: "clamp(52px, 9vw, 104px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: "-0.04em", margin: "0 0 6px", color: C.text }}>
          Mayank
        </h1>
        <h1 style={{ fontSize: "clamp(52px, 9vw, 104px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: "-0.04em", margin: "0 0 28px", background: `linear-gradient(135deg, ${C.a1} 0%, ${C.a2} 60%, ${C.a3} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Singh.
        </h1>

        <div style={{ fontSize: "clamp(18px, 2.5vw, 26px)", fontWeight: 300, color: C.muted, marginBottom: 32, minHeight: 38, fontFamily: "monospace" }}>
          <span style={{ color: C.a1 }}>{">"}</span>{" "}
          <span style={{ color: C.text }}>{displayed}</span>
          <span style={{ display: "inline-block", width: 2.5, height: "1em", background: C.a1, marginLeft: 2, verticalAlign: "text-bottom", animation: "blink 1s step-end infinite" }} />
        </div>

        <p style={{ fontSize: 17, lineHeight: 1.75, color: C.muted, maxWidth: 520, marginBottom: 44 }}>
          Passionate about crafting efficient digital experiences at the intersection of software engineering and intelligent systems. Skilled in full-stack development, machine learning, and problem-solving, with experience delivering impactful academic and industry projects.
        </p>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 56 }}>
          <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            style={{ padding: "14px 34px", background: `linear-gradient(135deg, ${C.a1}, ${C.a2})`, border: "none", borderRadius: 50, color: "#060a12", fontSize: 14, fontWeight: 800, cursor: "pointer", letterSpacing: "0.05em", boxShadow: `0 0 30px ${C.a1}44`, transition: "all 0.25s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px) scale(1.04)"; e.currentTarget.style.boxShadow = `0 10px 50px ${C.a1}55`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 0 30px ${C.a1}44`; }}>
            Explore My Work →
          </button>
          <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{ padding: "14px 34px", background: "transparent", border: `1px solid ${C.a1}44`, borderRadius: 50, color: C.a1, fontSize: 14, fontWeight: 600, cursor: "pointer", letterSpacing: "0.04em", transition: "all 0.25s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.a1; e.currentTarget.style.background = `${C.a1}12`; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = `${C.a1}44`; e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "none"; }}>
            Get in Touch
          </button>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 0 }}>
          {[["10+", "Projects"], ["150+", "DSA Problems"], ["7.5+", "CGPA"]].map(([n, l], i) => (
            <div key={l} style={{ paddingRight: 32, borderRight: i < 3 ? `1px solid ${C.border}` : "none", marginRight: 32 }}>
              <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: "-0.03em", background: `linear-gradient(135deg, ${[C.a1,C.a2,C.a3,C.a4][i]}, ${[C.a2,C.a3,C.a4,C.a1][i]})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
              <div style={{ fontSize: 11, color: C.muted, letterSpacing: "0.1em", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT SECTION ─────────────────────────────────────────────────
function AboutSection() {
  const traits = [
    { icon: "⚡", label: "Performance", desc: "Obsessed with speed. Every millisecond matters." },
    { icon: "🎨", label: "Design", desc: "Engineering with a designer's eye for detail." },
    { icon: "🔬", label: "Research", desc: "Stay on the bleeding edge of tech." },
    { icon: "🌐", label: "Scale", desc: "Built systems that reach millions of users." },
  ];
  return (
    <section id="about" style={{ padding: "140px 48px", maxWidth: 1200, margin: "0 auto", position: "relative" }}>
      <div style={{ position: "absolute", top: "10%", right: 0, width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${C.a2}08 0%, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        <div>
          <SectionHeader label="WHO I AM" title={"About\nMe."} accent={C.a2} />
          <p style={{ fontSize: 16, lineHeight: 1.85, color: C.muted, marginBottom: 20 }}>
            I'm a software engineer passionate about building scalable web applications and intelligent systems. I enjoy working at the intersection of full-stack development, machine learning, and user-centric design, where technical excellence meets real-world impact.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.85, color: C.muted }}>
            Currently pursuing a B.Tech in Information Technology while developing AI-powered applications, real-time analytics platforms, and modern web experiences. Previously contributed to projects at Infosys Springboard and Virtual Labs, IIT Kanpur.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {traits.map((t, i) => (
            <Tilt key={t.label} glow={[C.a1,C.a2,C.a3,C.a4][i]} style={{ padding: "28px 24px" }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{t.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 15, color: C.text, marginBottom: 6 }}>{t.label}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{t.desc}</div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS SECTION ────────────────────────────────────────────────
function SkillsSection() {
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(null);
  const ref = useRef(null);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.15 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} style={{ padding: "140px 48px", position: "relative", overflow: "hidden" }}>
      <GridFloor color={C.a2} opacity={0.04} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionHeader label="CAPABILITIES" title="Skills &amp; Stack" accent={C.a2} centered
          sub="Technologies I use to bring ideas from concept to production." />

        {/* 3D Skill hexagons */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 48 }}>
          {SKILLS.map((skill, i) => (
            <Tilt key={skill.name} glow={skill.color} style={{ padding: "28px 28px 24px" }}
              depth={10}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: `${skill.color}18`, border: `1px solid ${skill.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: skill.icon.length > 2 ? 13 : 20, fontWeight: 900, color: skill.color, fontFamily: "monospace", flexShrink: 0 }}>
                  {skill.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: C.text }}>{skill.name}</div>
                  <div style={{ fontSize: 12, color: skill.color, fontFamily: "monospace", fontWeight: 600 }}>{skill.level}% proficiency</div>
                </div>
              </div>
              {/* 3D depth bar */}
              <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 6, height: 8, overflow: "visible", position: "relative" }}>
                <div style={{ height: "100%", width: inView ? `${skill.level}%` : "0%", background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`, borderRadius: 6, transition: `width 1.4s cubic-bezier(.23,1,.32,1) ${i * 0.07}s`, boxShadow: `0 0 12px ${skill.color}88, 0 4px 8px ${skill.color}44` }} />
                <div style={{ position: "absolute", top: 2, left: 2, right: `${100 - skill.level}%`, height: 2, background: "rgba(255,255,255,0.35)", borderRadius: 6, transition: `right 1.4s cubic-bezier(.23,1,.32,1) ${i * 0.07}s` }} />
              </div>
            </Tilt>
          ))}
        </div>

        {/* 3D floating tech badges */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          {["Next.js","Prisma","PostgreSQL","Redis","Tailwind","Vite","WASM","WebGL","Kafka","K8s","Terraform","CI/CD"].map((tech, i) => (
            <div key={tech} style={{ padding: "8px 18px", borderRadius: 50, background: `${C.bgCard2}`, border: `1px solid ${C.border}`, color: C.muted, fontSize: 13, fontWeight: 500, cursor: "default", transition: "all 0.25s", transform: "perspective(200px) rotateX(5deg)" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.a1 + "55"; e.currentTarget.style.color = C.a1; e.currentTarget.style.transform = "perspective(200px) rotateX(0deg) translateY(-4px)"; e.currentTarget.style.boxShadow = `0 8px 20px ${C.a1}22`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.muted; e.currentTarget.style.transform = "perspective(200px) rotateX(5deg)"; e.currentTarget.style.boxShadow = "none"; }}>
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS SECTION ──────────────────────────────────────────────
function ProjectsSection() {
  const [active, setActive] = useState(null);
  return (
    <section id="projects" style={{ padding: "140px 48px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "30%", left: "5%", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${C.a3}07 0%, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionHeader label="PORTFOLIO" title="Selected Work" accent={C.a3} sub="Projects that pushed the boundary of what's possible." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
          {PROJECTS.map((p, i) => <ProjectCard3D key={p.title} project={p} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectCard3D({ project: p }) {
  const ref = useRef(null);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [hov, setHov] = useState(false);
  const onMove = useCallback((e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    setRot({ x: -((e.clientY - r.top - r.height/2) / (r.height/2)) * 12, y: ((e.clientX - r.left - r.width/2) / (r.width/2)) * 12 });
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseEnter={() => setHov(true)} onClick={() => window.open(p.link, "_blank")} onMouseLeave={() => { setRot({ x:0,y:0 }); setHov(false);  }}
      style={{ transform: `perspective(1000px) rotateX(${rot.x}deg) rotateY(${rot.y}deg) translateZ(${hov?28:0}px)`, transition: hov ? "transform 0.04s" : "transform 0.7s cubic-bezier(.23,1,.32,1)", background: C.bgCard, borderRadius: 24, border: `1px solid ${hov ? p.color+"66" : C.border}`, padding: "36px", position: "relative", overflow: "hidden", boxShadow: hov ? `0 50px 100px rgba(0,0,0,0.65), 0 0 60px ${p.color}18` : `0 12px 48px rgba(0,0,0,0.5)` }}>
      {/* Top accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${p.color}, ${p.accent})`, opacity: hov ? 1 : 0.5, transition: "opacity 0.3s" }} />
      {/* BG glow */}
      <div style={{ position: "absolute", top: -80, right: -80, width: 240, height: 240, borderRadius: "50%", background: `radial-gradient(circle, ${p.color}10 0%, transparent 70%)`, opacity: hov ? 1 : 0.4, transition: "opacity 0.3s" }} />
      {/* Inner shine */}
      <div style={{ position: "absolute", inset: 0, background: hov ? `radial-gradient(ellipse at 30% 0%, ${p.color}08 0%, transparent 60%)` : "none", borderRadius: 24, pointerEvents:"none" }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, position: "relative" }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: `${p.color}18`, border: `1px solid ${p.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: p.color, boxShadow: hov ? `0 0 20px ${p.color}44` : "none", transition: "box-shadow 0.3s" }}>
          {p.icon}
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: p.color, lineHeight: 1, letterSpacing: "-0.02em" }}>{p.stat}</div>
          <div style={{ fontSize: 10, color: C.muted, letterSpacing: "0.1em", marginTop: 2 }}>{p.statLabel}</div>
        </div>
      </div>
      <div style={{ fontSize: 11, color: C.muted, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 8 }}>{p.year}</div>
      <h3 style={{ fontSize: 22, fontWeight: 800, color: C.text, marginBottom: 12, letterSpacing: "-0.02em", position: "relative" }}>{p.title}</h3>
      <p style={{ fontSize: 14, lineHeight: 1.75, color: C.muted, marginBottom: 24, position: "relative" }}>{p.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, position: "relative" }}>
        {p.tags.map(tag => (
          <span key={tag} style={{ padding: "4px 12px", borderRadius: 50, background: `${p.color}14`, border: `1px solid ${p.color}33`, color: p.color, fontSize: 11, fontWeight: 700, letterSpacing: "0.05em" }}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

// ─── EXPERIENCE SECTION ────────────────────────────────────────────
function ExperienceSection() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  return (
    <section id="experience" ref={ref} style={{ padding: "140px 48px", position: "relative", overflow: "hidden" }}>
      <GridFloor color={C.a3} opacity={0.04} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionHeader label="JOURNEY" title="Experience" accent={C.a4} sub="Where I've built and what I've shipped." />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 20 }}>
            {EXPERIENCE.map((exp, i) => (
              <Tilt key={exp.company} glow={exp.color} style={{ padding: "32px" }} depth={8}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 18, color: C.text, letterSpacing: "-0.01em" }}>{exp.role}</div>
                    <div style={{ fontSize: 14, color: exp.color, fontWeight: 600, marginTop: 2 }}>{exp.company}</div>
                  </div>
                  <span style={{ fontSize: 11, color: C.muted, fontFamily: "monospace", padding: "4px 10px", borderRadius: 50, background: `${exp.color}14`, border: `1px solid ${exp.color}33`, whiteSpace: "nowrap" }}>{exp.period}</span>
                </div>
                <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.7, margin: 0 }}>{exp.desc}</p>
                <div style={{ height: 2, marginTop: 20, background: `linear-gradient(90deg, ${exp.color}, transparent)`, borderRadius: 2, width: inView ? "100%" : "0%", transition: `width 1.2s cubic-bezier(.23,1,.32,1) ${i * 0.2}s` }} />
              </Tilt>
            ))}
          </div>

          {/* 3D rotating stats panel */}
          <div style={{ position: "sticky", top: 120 }}>
            <Tilt glow={C.a4} style={{ padding: "40px" }} depth={6}>
              <div style={{ fontSize: 12, color: C.a4, letterSpacing: "0.2em", fontFamily: "monospace", marginBottom: 28 }}>IMPACT METRICS</div>
              {[
                { label: "Engineers Mentored", value: "18+", color: C.a1 },
                { label: "Codebases Shipped", value: "48", color: C.a2 },
                { label: "GitHub Stars", value: "12k+", color: C.a3 },
                { label: "Open Source PRs", value: "340+", color: C.a4 },
                { label: "Uptime SLA", value: "99.98%", color: C.a1 },
              ].map((m, i) => (
                <div key={m.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: i < 4 ? `1px solid ${C.border}` : "none" }}>
                  <span style={{ fontSize: 14, color: C.muted }}>{m.label}</span>
                  <span style={{ fontSize: 22, fontWeight: 900, color: m.color, letterSpacing: "-0.02em" }}>{m.value}</span>
                </div>
              ))}
            </Tilt>

            {/* 3D decorative cube */}
            <div style={{ marginTop: 24, display: "flex", justifyContent: "center", opacity: 0.6 }}>
              <Cube3D size={70} color1={C.a4} color2={C.a3} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT SECTION ───────────────────────────────────────────────
function ContactSection() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" style={{ padding: "140px 48px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${C.a1}08 0%, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "20%", left: "5%", pointerEvents: "none", opacity: 0.3 }}>
        <Cube3D size={90} color1={C.a1} color2={C.a2} />
      </div>
      <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionHeader label="CONTACT" title="Let's Build Together" accent={C.a1} centered
          sub="Open to full-time roles, freelance, and bold ideas. Reach out." />
        <Tilt glow={C.a1} style={{ padding: 48 }} depth={6}>
          {sent ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: 60, marginBottom: 20 }}>✦</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.a1, marginBottom: 10 }}>Message sent!</div>
              <div style={{ color: C.muted }}>I'll get back to you within 24 hours.</div>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[["Name", "text", "Your name"], ["Email", "email", "you@email.com"]].map(([l, t, ph]) => (
                  <div key={l}>
                    <label style={{ display: "block", fontSize: 11, color: C.muted, letterSpacing: "0.14em", marginBottom: 8 }}>{l.toUpperCase()}</label>
                    <input type={t} placeholder={ph} style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 16px", color: C.text, fontSize: 14, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s, box-shadow 0.2s", fontFamily: "inherit" }}
                      onFocus={e => { e.target.style.borderColor = C.a1+"77"; e.target.style.boxShadow = `0 0 0 3px ${C.a1}12`; }}
                      onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = "none"; }} />
                  </div>
                ))}
              </div>
              {[["Subject", "text", "What's this about?"], ["Message", "textarea", "Tell me about your project..."]].map(([l, t, ph]) => (
                <div key={l}>
                  <label style={{ display: "block", fontSize: 11, color: C.muted, letterSpacing: "0.14em", marginBottom: 8 }}>{l.toUpperCase()}</label>
                  {t === "textarea" ? (
                    <textarea placeholder={ph} rows={5} style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 16px", color: C.text, fontSize: 14, resize: "vertical", outline: "none", fontFamily: "inherit", boxSizing: "border-box", transition: "border-color 0.2s, box-shadow 0.2s" }}
                      onFocus={e => { e.target.style.borderColor = C.a1+"77"; e.target.style.boxShadow = `0 0 0 3px ${C.a1}12`; }}
                      onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = "none"; }} />
                  ) : (
                    <input type={t} placeholder={ph} style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 16px", color: C.text, fontSize: 14, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s, box-shadow 0.2s", fontFamily: "inherit" }}
                      onFocus={e => { e.target.style.borderColor = C.a1+"77"; e.target.style.boxShadow = `0 0 0 3px ${C.a1}12`; }}
                      onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = "none"; }} />
                  )}
                </div>
              ))}
              <button onClick={() => setSent(true)}
                style={{ padding: "16px", background: `linear-gradient(135deg, ${C.a1}, ${C.a2})`, border: "none", borderRadius: 12, color: "#060a12", fontSize: 15, fontWeight: 800, cursor: "pointer", letterSpacing: "0.05em", boxShadow: `0 0 30px ${C.a1}33`, transition: "all 0.25s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${C.a1}44`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 0 30px ${C.a1}33`; }}>
                Send Message →
              </button>
            </div>
          )}
        </Tilt>

        {/* Social links */}
        <div style={{ display: "flex", justifyContent: "center", gap: 28, marginTop: 48 }}>
          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                color: C.muted,
                fontSize: 13,
                textDecoration: "none",
                letterSpacing: "0.06em",
                transition: "color 0.2s, transform 0.2s",
                padding: "8px 16px",
                borderRadius: 50,
                border: `1px solid transparent`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = item.color;
                e.currentTarget.style.borderColor = item.color + "33";
                e.currentTarget.style.background = item.color + "10";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = C.muted;
                e.currentTarget.style.borderColor = "transparent";
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "none";
              }}
            >
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ROOT ──────────────────────────────────────────────────────────
export default function Portfolio() {
  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Inter',-apple-system,BlinkMacSystemFont,sans-serif", color: C.text, overflowX: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes breathe { 0%,100%{transform:scale(1);opacity:0.6} 50%{transform:scale(1.1);opacity:1} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder, textarea::placeholder { color: #3a5870; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: ${C.a1}44; border-radius: 3px; }
        h2 { white-space: pre-line; }
      `}</style>

      <ParticleField />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <HeroSection />
        <div style={{ height: 1, margin: "0 48px", background: `linear-gradient(90deg, transparent, ${C.a1}33, ${C.a2}33, transparent)` }} />
        <AboutSection />
        <div style={{ height: 1, margin: "0 48px", background: `linear-gradient(90deg, transparent, ${C.a2}33, ${C.a3}33, transparent)` }} />
        <SkillsSection />
        <div style={{ height: 1, margin: "0 48px", background: `linear-gradient(90deg, transparent, ${C.a3}33, ${C.a4}33, transparent)` }} />
        <ProjectsSection />
        <div style={{ height: 1, margin: "0 48px", background: `linear-gradient(90deg, transparent, ${C.a4}33, ${C.a1}33, transparent)` }} />
        <ExperienceSection />
        <div style={{ height: 1, margin: "0 48px", background: `linear-gradient(90deg, transparent, ${C.a1}33, ${C.a2}33, transparent)` }} />
        <ContactSection />
        <footer style={{ textAlign: "center", padding: "40px 48px", color: C.muted, fontSize: 12, borderTop: `1px solid ${C.border}`, letterSpacing: "0.06em" }}>
          DESIGNED &amp; BUILT BY MAYANK SINGH · {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}
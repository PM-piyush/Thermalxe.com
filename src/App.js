import React, { useState, useEffect, useRef, useCallback } from "react";
import myLogo from "./assets/thermalxe_logo.svg";
import localBagImage from './assets/bag.png';

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */
const FAVICON_SVG = `data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyBpZD0iTGF5ZXJfMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgODMuMSAzMiI+CiAgPGRlZnM+CiAgICA8c3R5bGU+CiAgICAgIC5zdDAgewogICAgICAgIGZpbGw6IHVybCgjbGluZWFyLWdyYWRpZW50Mik7CiAgICAgIH0KICAgICAgLnN0MSB7CiAgICAgICAgZmlsbDogdXJsKCNsaW5lYXItZ3JhZGllbnQxKTsKICAgICAgfQogICAgICAuc3QyIHsKICAgICAgICBmaWxsOiB1cmwoI2xpbmVhci1ncmFkaWVudCk7CiAgICAgIH0KICAgIDwvc3R5bGU+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImxpbmVhci1ncmFkaWVudCIgeDE9IjE3LjEiIHkxPSIyLjYiIHgyPSIzOC45IiB5Mj0iMzIuMiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmYWE2MWIiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTkzZTNhIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJsaW5lYXItZ3JhZGllbnQxIiB4MT0iMjAuNyIgeTE9IjIwLjMiIHgyPSIxMC42IiB5Mj0iMjguMiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNlZTYxMzMiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMmQyYjZkIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJsaW5lYXItZ3JhZGllbnQyIiB4MT0iNjMuMyIgeTE9Ii0xLjgiIHgyPSI2My4zIiB5Mj0iMzQuNCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmYWE2MWIiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTkzZTNhIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8cG9seWdvbiBjbGFzcz0ic3QyIiBwb2ludHM9IjIwLjIgMSA4LjkgMSAzNCAzMS42IDQ1LjYgMzEuNiAyMC4yIDEiLz4KICA8cG9seWdvbiBjbGFzcz0ic3QxIiBwb2ludHM9IjM4LjkgMSA1MC4yIDEgMTIuNiAzMS42IDEgMzEuNiAzOC45IDEiLz4KICA8cGF0aCBjbGFzcz0ic3QwIiBkPSJNNTguOCw3LjhjLTEuNiwwLTEuOS41LTIuNCwyLjJsLS43LDMuM2gyMGwtMi4yLDZoLTE5LjFsLS42LDNjLS4yLDEuNS4xLDIsMS43LDJoMjIuM2wtMS41LDUuOXMtMjAuOC4yLTI0LjguMi02LjgtMi43LTYuMy02LjlsMy43LTE2LjNjLjUtMy41LDIuOC01LjYsNi44LTUuNnMyNS42LDAsMjUuNiwwbC0xLjcsNmgtMjAuOVoiLz4KPC9zdmc+`;

const BAG_IMG = localBagImage;

const COLORS = {
  fire: "#E8593C",
  fireL: "#FF7A5A",
  brand: "#052c65",
  bg: "#F7F5F2",
  bgAlt: "#ffffff",
  dim: "#6B6763",
  border: "rgba(0,0,0,0.08)",
};

const PCM_RANGE = [
  { cls: "txe78",  label: "TXE +78", name: "Hot Food Delivery",       apps: "Hot food delivery, water heating, space heating",           border: "rgba(220,50,20,.32)",  shadow: "rgba(220,50,20,.12)",  grad: "linear-gradient(270deg,#FF4500,#E8593C,#FF8000,#C03010,#FF4500)" },
  { cls: "txe30",  label: "TXE +30", name: "Smart Building",          apps: "Solar panel cooling, data centre thermal management",       border: "rgba(230,120,20,.32)", shadow: "rgba(230,120,20,.12)", grad: "linear-gradient(270deg,#E67814,#F5A84B,#FF8C00,#C05000,#E67814)" },
  { cls: "txe18",  label: "TXE +18", name: "Hatchery & Confectionery",apps: "Eggs, chocolates, temperature-sensitive produce",           border: "rgba(130,180,50,.32)", shadow: "rgba(130,180,50,.12)", grad: "linear-gradient(270deg,#82B432,#BDE060,#5A9010,#9DC830,#82B432)" },
  { cls: "txe5",   label: "TXE +5",  name: "Pharma Cold Chain",       apps: "Pharmaceutical products, vaccines, and biologics",         border: "rgba(20,160,190,.32)", shadow: "rgba(20,160,190,.12)", grad: "linear-gradient(270deg,#14A0BE,#6CCCE0,#0080A0,#00C0E0,#14A0BE)" },
  { cls: "txen1",  label: "TXE −1",  name: "Dairy Logistics",         apps: "Milk and allied dairy product distribution",               border: "rgba(30,100,220,.32)", shadow: "rgba(30,100,220,.12)", grad: "linear-gradient(270deg,#1E64DC,#70A0F5,#1040B0,#5090FF,#1E64DC)" },
  { cls: "txen18", label: "TXE −18", name: "Frozen Foods",            apps: "Ice creams, frozen ready meals, frozen foods",             border: "rgba(90,60,200,.32)",  shadow: "rgba(90,60,200,.12)",  grad: "linear-gradient(270deg,#5A3CC8,#9B80F0,#3A20A0,#7B50E8,#5A3CC8)" },
];

const COMPARE_ROWS = [
  ["Heat retention duration",  "✓ 4–6 hours",          "30–60 minutes"],
  ["Active thermal source",    "✓ PCM-powered",         "✕ Passive only"],
  ["Electricity required",     "✓ None",                "None"],
  ["Temperature stability",    "✓ 60–70°C stable",      "✕ Rapid drop"],
  ["Scalable for fleets",      "✓ Modular cartridge",   "✕ Not scalable"],
  ["Unit ROI",                 "✓ 4–6 months payback",  "Ongoing costs"],
  ["Custom brand ready",       "✓ Full branding",       "Limited"],
];

const COMPETITORS = [
  {
    init: "P", ic: "#E8593C", wb: "rgba(232,89,60,.1)", wbo: "rgba(232,89,60,.3)",
    name: "PLUSS Advanced Technologies", origin: "India · PCM & Specialty Polymers", tag: "Closest Indian Rival",
    desc: "India's most established PCM company — 30+ years across 40 countries. Their Prongo line targets food cold chain, Celsure serves pharma.",
    stats: [["40+","Countries"],["20K+","Products"],["Broad","Cold & Hot"]],
    edge: "PLUSS focuses on cold chain and pharmaceuticals — not hot food delivery. Their portfolio is wide but not purpose-built for last-mile QSR and cloud kitchen use cases.",
  },
  {
    init: "H", ic: "#5BAEE8", wb: "rgba(91,174,232,.1)", wbo: "rgba(91,174,232,.3)",
    name: "Heatventors", origin: "Europe · Intelligent Thermal Battery", tag: "Industrial Scale",
    desc: "European innovator focused on large-scale industrial HVAC thermal batteries — their HeatTank series ranges from 10 kWh to GigaBattery installations.",
    stats: [["20–50%","Energy Saved"],["25Y+","Lifetime"],["GWs","Max Cap"]],
    edge: "Heatventors targets HVAC and industrial buildings — not food delivery logistics. Their systems are fixed infrastructure, not portable delivery bags.",
  },
  {
    init: "M", ic: "#4CD97B", wb: "rgba(39,174,96,.1)", wbo: "rgba(39,174,96,.3)",
    name: "MGA Thermal", origin: "Australia · Grid-Scale Storage", tag: "Grid Energy",
    desc: "Australian deep-tech solving grid-scale decarbonisation with electro-thermal energy storage — 200–300% higher capacity than traditional thermal storage.",
    stats: [["200–300%","More Cap"],["GWh","Scale"],["Grid","Focus"]],
    edge: "MGA Thermal plays in utility-scale grid infrastructure. ThermalXE applies the same physics to millions of daily food deliveries — a completely different market.",
  },
];

const GTM_CARDS = [
  { n: 1, title: "Food Delivery Platforms",  body: "Direct partnerships with Zomato and Swiggy for integrated logistics and branded deployment at restaurant scale.", tag: "Platform Partners" },
  { n: 2, title: "QSR Chains",               body: "Enterprise supply agreements with KFC, Domino's, and other national QSR chains seeking temperature-quality differentiation.", tag: "Enterprise" },
  { n: 3, title: "Cloud Kitchens",           body: "Capture the rapidly-growing cloud kitchen segment where temperature control directly drives repeat orders and review scores.", tag: "High Growth" },
  { n: 4, title: "Standalone Restaurants",   body: "Empower independent restaurants to compete on delivery quality — offering a premium experience that retains customers.", tag: "Direct Sales" },
];

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */

function useBreakpoint() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h, { passive: true });
    return () => window.removeEventListener("resize", h);
  }, []);
  return { isMobile: w < 640, isTablet: w >= 640 && w < 1024, isDesktop: w >= 1024 };
}

function useInView() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // If element is already in view on mount, show immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVis(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVis(true);
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

function useCountUp(target, active) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / 1600, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target]);
  return n;
}

/* ─────────────────────────────────────────────
   SHARED COMPONENTS
───────────────────────────────────────────── */
function Reveal({ children, dir = "up", delay = 0, style = {} }) {
  const [ref, vis] = useInView();
  const tx =
    dir === "left"  ? "translateX(-28px)" :
    dir === "right" ? "translateX(28px)"  :
    "translateY(22px)";
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : tx,
        transition: `opacity .75s cubic-bezier(.16,1,.3,1) ${delay}s, transform .6s cubic-bezier(.16,1,.3,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Logo({ h = 36 }) {
  return (
    <img
      src={myLogo}
      alt="ThermalXE"
      style={{ height: h, width: "auto", display: "block" }}
    />
  );
}

function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setPct(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      style={{
        position: "fixed", top: 0, left: 0, zIndex: 9999,
        height: 3, borderRadius: "0 2px 2px 0",
        width: `${pct}%`,
        background: "linear-gradient(90deg,#C03E26,#E8593C,#FF7A5A)",
        transition: "width 0.1s linear",
        pointerEvents: "none",
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   NAV
───────────────────────────────────────────── */
function Nav({ onContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isMobile, isTablet } = useBreakpoint();
  const compact = isMobile || isTablet;

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    ["#problem", "Problem"],
    ["#how",     "Technology"],
    ["#product", "Product"],
    ["#gtm",     "GTM"],
  ];

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.95)" : "#fff",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: `1px solid ${scrolled ? "rgba(5,44,101,0.12)" : "rgba(5,44,101,0.06)"}`,
        boxShadow: scrolled ? "0 4px 24px rgba(5,44,101,0.07)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: compact ? "14px 20px" : "16px 48px",
        }}
      >
        <a href="#top" style={{ textDecoration: "none" }}>
          <Logo h={compact ? 28 : 34} />
        </a>

        {!compact && (
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            {links.map(([href, label]) => (
              <a
                key={href} href={href}
                style={{ color: COLORS.brand, textDecoration: "none", fontSize: 12, fontWeight: 600, opacity: 0.8, textTransform: "uppercase", letterSpacing: "0.5px" }}
              >
                {label}
              </a>
            ))}
            <button
              onClick={onContact}
              style={{ background: COLORS.fire, color: "#fff", border: "none", borderRadius: 4, padding: "10px 20px", fontFamily: "Montserrat,sans-serif", fontSize: 12, fontWeight: 700, cursor: "pointer", letterSpacing: "0.5px", textTransform: "uppercase" }}
            >
              Get In Touch
            </button>
          </div>
        )}

        {compact && (
          <button
            onClick={() => setMenuOpen(o => !o)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", flexDirection: "column", gap: 5 }}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                style={{
                  display: "block", height: 2, width: 22, background: COLORS.brand, borderRadius: 2,
                  transition: "all 0.25s",
                  ...(menuOpen && i === 0 ? { transform: "rotate(45deg) translate(5px,5px)", background: COLORS.fire } : {}),
                  ...(menuOpen && i === 1 ? { opacity: 0 } : {}),
                  ...(menuOpen && i === 2 ? { transform: "rotate(-45deg) translate(5px,-5px)", background: COLORS.fire } : {}),
                }}
              />
            ))}
          </button>
        )}
      </div>

      {compact && menuOpen && (
        <div style={{ background: "#fff", borderTop: `1px solid ${COLORS.border}`, padding: "16px 20px", display: "flex", flexDirection: "column" }}>
          {links.map(([href, label]) => (
            <a
              key={href} href={href}
              onClick={() => setMenuOpen(false)}
              style={{ color: COLORS.brand, textDecoration: "none", fontSize: 14, fontWeight: 600, padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}
            >
              {label}
            </a>
          ))}
          <button
            onClick={() => { setMenuOpen(false); onContact(); }}
            style={{ marginTop: 14, background: COLORS.fire, color: "#fff", border: "none", borderRadius: 4, padding: "13px 20px", fontFamily: "Montserrat,sans-serif", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
          >
            Get In Touch →
          </button>
        </div>
      )}
    </nav>
  );
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero({ onContact }) {
  const [temp, setTemp] = useState(70);
  const { isMobile, isTablet } = useBreakpoint();
  const compact = isMobile || isTablet;

  useEffect(() => {
    const temps = [60, 63, 66, 69, 70, 68, 65, 62, 64, 67, 70];
    let i = 0;
    const id = setInterval(() => setTemp(temps[i++ % temps.length]), 700);
    return () => clearInterval(id);
  }, []);

  const pct = (temp - 60) / 10;
  const tColor = `rgb(${Math.round(50 + 182 * pct)},${Math.round(130 - 41 * pct)},${Math.round(230 - 170 * pct)})`;

  return (
    <section
      id="top"
      style={{
        minHeight: "100vh", display: "flex", alignItems: "center", background: "#fff",
        padding: isMobile ? "100px 20px 60px" : isTablet ? "110px 32px 60px" : "120px 48px 80px",
        position: "relative", overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 70% at 65% 50%,rgba(232,89,60,0.05) 0%,transparent 60%)", pointerEvents: "none" }} />
      <div
        style={{
          maxWidth: 1200, margin: "0 auto", width: "100%",
          display: "grid", gridTemplateColumns: compact ? "1fr" : "1fr 1fr",
          gap: compact ? 40 : 72, alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(232,89,60,0.1)", border: "1px solid rgba(232,89,60,0.28)",
              color: COLORS.fireL, fontSize: 11, fontWeight: 600, letterSpacing: "1.5px",
              textTransform: "uppercase", padding: "6px 14px", borderRadius: 2, marginBottom: 22,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.fire, animation: "txPulse 2s ease-in-out infinite", display: "block" }} />
            PCM Thermal Technology
          </div>
          <h1
            style={{
              fontFamily: "Montserrat,sans-serif",
              fontSize: isMobile ? "clamp(32px,8vw,44px)" : isTablet ? "clamp(36px,5vw,52px)" : "clamp(40px,5vw,64px)",
              fontWeight: 800, lineHeight: 1.08, letterSpacing: "-1.5px", color: COLORS.brand, marginBottom: 20,
            }}
          >
            Delivering Food<br />
            at the <em style={{ fontStyle: "normal", color: COLORS.fire }}>Right</em><br />
            Temperature.
          </h1>
          <p style={{ fontSize: compact ? 15 : 17, fontWeight: 300, color: COLORS.dim, lineHeight: 1.75, maxWidth: 420, marginBottom: 32 }}>
            ThermalXE's Smart Hot Box uses Phase Change Materials to keep food at 60–70°C for 4–6 hours. No electricity. No batteries. Just thermal physics.
          </p>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <button
              onClick={onContact}
              style={{ background: COLORS.fire, color: "#fff", padding: compact ? "13px 28px" : "15px 34px", border: "none", borderRadius: 4, fontFamily: "Montserrat,sans-serif", fontSize: compact ? 14 : 15, fontWeight: 700, cursor: "pointer" }}
            >
              Get In Touch →
            </button>
            <a href="#how" style={{ color: COLORS.brand, fontFamily: "Montserrat,sans-serif", fontSize: 14, fontWeight: 600, textDecoration: "none", opacity: 0.65 }}>
              How it works →
            </a>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", position: "relative", marginTop: compact ? 8 : 0 }}>
          <div style={{ position: "relative", width: "100%", maxWidth: isTablet ? 380 : 460 }}>
            <img
              src={BAG_IMG}
              alt="ThermalXE Hot Box"
              style={{ width: "100%", borderRadius: 24, display: "block", filter: "drop-shadow(0 28px 56px rgba(0,0,0,0.18))" }}
            />
            <div
              style={{
                position: "absolute", bottom: compact ? 16 : 24, left: compact ? -8 : -16,
                background: "rgba(255,255,255,0.96)", border: "1px solid rgba(232,89,60,0.22)",
                borderRadius: 12, padding: compact ? "10px 14px" : "14px 18px",
                backdropFilter: "blur(12px)", boxShadow: "0 8px 28px rgba(0,0,0,0.09)",
              }}
            >
              <div style={{ fontFamily: "Montserrat,sans-serif", fontSize: compact ? 18 : 21, fontWeight: 800, color: COLORS.fire, lineHeight: 1 }}>4–6h</div>
              <div style={{ fontSize: 11, color: COLORS.dim, marginTop: 3, letterSpacing: "0.5px", textTransform: "uppercase" }}>Heat Retention</div>
            </div>
            <div
              style={{
                position: "absolute", top: compact ? 16 : 28, right: compact ? -8 : -16,
                background: "rgba(255,255,255,0.96)", border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: 12, padding: compact ? "10px 14px" : "14px 18px",
                backdropFilter: "blur(12px)", boxShadow: "0 8px 28px rgba(0,0,0,0.09)",
              }}
            >
              <div style={{ fontFamily: "Montserrat,sans-serif", fontSize: compact ? 14 : 17, fontWeight: 800, lineHeight: 1, transition: "color 0.3s", color: tColor }}>
                TXE {temp}°C
              </div>
              <div style={{ fontSize: 11, color: COLORS.dim, marginTop: 3, letterSpacing: "0.5px", textTransform: "uppercase" }}>Live Temperature</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PROBLEM
───────────────────────────────────────────── */
function StatCard({ val, display, desc }) {
  const [ref, vis] = useInView();
  const n = useCountUp(val, vis);
  return (
    <div
      ref={ref}
      style={{
        border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 18px",
        background: COLORS.bg, position: "relative", overflow: "hidden",
        opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
        transition: "opacity 0.7s ease, transform 0.6s ease, border-color 0.3s, box-shadow 0.3s",
        cursor: "default",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.fire; e.currentTarget.style.transform = "translateX(4px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "none"; }}
    >
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: COLORS.fire }} />
      <div style={{ paddingLeft: 10 }}>
        <div style={{ fontFamily: "Montserrat,sans-serif", fontSize: 38, fontWeight: 800, color: COLORS.fire, lineHeight: 1 }}>{display(n)}</div>
        <p style={{ fontSize: 13, color: COLORS.dim, marginTop: 6, lineHeight: 1.55 }}>{desc}</p>
      </div>
    </div>
  );
}

function Problem() {
  const { isMobile, isTablet } = useBreakpoint();
  const compact = isMobile || isTablet;
  const pad = isMobile ? "60px 20px" : isTablet ? "60px 32px" : "80px 48px";
  const pains = [
    "Basic bags retain heat for only 15–20 minutes",
    "No active thermal source — just passive insulation",
    "Customer complaints and refund rates climb",
    "Restaurants lose repeat business",
    "No scalable, battery-free solution for the Indian market",
  ];

  return (
    <section id="problem" style={{ padding: pad, background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: COLORS.fire, marginBottom: 14 }}>The Problem We Are Solving</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "Montserrat,sans-serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 800, color: COLORS.brand, lineHeight: 1.12, letterSpacing: "-1.5px", marginBottom: 16 }}>
            Hot Food, Not<br />Delivered Hot.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize: compact ? 14 : 16, fontWeight: 300, color: COLORS.dim, maxWidth: 500, lineHeight: 1.75, marginBottom: 36 }}>
            India's food delivery ecosystem processes millions of orders daily — but temperature failure is costing restaurants customers and revenue.
          </p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr" : "1fr 1fr", gap: compact ? 32 : 72, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <StatCard val={70}  display={n => `${n}%`}     desc="of food orders lose optimal temperature before reaching the customer" />
            <StatCard val={150} display={n => `$${n}B+`}   desc="global food delivery market where temperature control remains largely unsolved" />
            <StatCard val={40}  display={n => `20–${n}`}   desc="minutes average delivery time — far beyond what basic insulated bags can sustain" />
          </div>
          <Reveal dir={compact ? "up" : "right"} delay={0.1}>
            <div style={{ background: "rgba(232,89,60,0.04)", border: "1px solid rgba(232,89,60,0.18)", borderRadius: 12, padding: compact ? 24 : 36 }}>
              <h3 style={{ fontFamily: "Montserrat,sans-serif", fontSize: compact ? 18 : 21, fontWeight: 700, color: COLORS.brand, marginBottom: 12 }}>Why Existing Solutions Fail</h3>
              <p style={{ fontSize: 14, color: COLORS.dim, lineHeight: 1.7, marginBottom: 16 }}>
                Current insulated delivery bags only slow heat loss — they can't maintain temperature. Delivery workers, restaurants, and customers all lose.
              </p>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {pains.map(p => (
                  <li key={p} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 13, color: COLORS.dim }}>
                    <span style={{ color: COLORS.fire, fontWeight: 700, fontSize: 11, flexShrink: 0, marginTop: 2 }}>✕</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   HOW IT WORKS
───────────────────────────────────────────── */
function HowItWorks() {
  const { isMobile, isTablet } = useBreakpoint();
  const pad = isMobile ? "60px 20px" : isTablet ? "60px 32px" : "80px 48px";
  const cols = isMobile ? "1fr 1fr" : isTablet ? "1fr 1fr" : "repeat(4,1fr)";

  const steps = [
    { n: "01", t: "PCM Pre-Charging",    b: "The PCM module is heated at the restaurant before dispatch — charged like a thermal battery in minutes." },
    { n: "02", t: "Latent Heat Storage", b: "PCM absorbs and stores large amounts of heat energy during its solid-to-liquid phase transition at a precise temperature." },
    { n: "03", t: "Slow Heat Release",   b: "During delivery, PCM releases stored heat slowly as it re-solidifies — maintaining 60–70°C throughout the journey." },
    { n: "04", t: "Delivered Hot",       b: "Food arrives at restaurant quality — 4 to 6 hours after dispatch. No batteries, no electricity, no compromise." },
  ];

  return (
    <section id="how" style={{ padding: pad, background: COLORS.bg }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: COLORS.fire, marginBottom: 14 }}>Technology</p></Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "Montserrat,sans-serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 800, color: COLORS.brand, lineHeight: 1.12, letterSpacing: "-1.5px", marginBottom: 16 }}>
            Powered by Thermal Physics.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize: 16, fontWeight: 300, color: COLORS.dim, maxWidth: 500, lineHeight: 1.75, marginBottom: 44 }}>
            Phase Change Materials store and release latent heat — keeping food at precise temperatures without any power source.
          </p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: cols, borderRadius: 12, overflow: "hidden", border: `1px solid ${COLORS.border}`, gap: 1, background: COLORS.border }}>
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div
                style={{ background: "#fff", padding: isMobile ? "24px 18px" : "32px 26px", height: "100%", transition: "background 0.3s", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#FDF4F1"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#fff"; }}
              >
                <div style={{ fontFamily: "Montserrat,sans-serif", fontSize: isMobile ? 38 : 46, fontWeight: 800, color: COLORS.fire, lineHeight: 1, marginBottom: 14 }}>{s.n}</div>
                <h4 style={{ fontFamily: "Montserrat,sans-serif", fontSize: isMobile ? 14 : 16, fontWeight: 700, color: COLORS.brand, marginBottom: 8 }}>{s.t}</h4>
                <p style={{ fontSize: 13, color: COLORS.dim, lineHeight: 1.65 }}>{s.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PRODUCT
───────────────────────────────────────────── */
const LINE_ICONS = {
  structure: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="15" rx="2" /><polyline points="16 2 12 7 8 2" /><line x1="12" y1="12" x2="12" y2="17" /><line x1="9" y1="14.5" x2="15" y2="14.5" />
    </svg>
  ),
  pcm: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C12 2 7 8 7 13a5 5 0 0010 0c0-5-5-11-5-11z" /><path d="M9.5 14.5A2.5 2.5 0 0012 17" />
    </svg>
  ),
  compartment: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /><rect x="13" y="13" width="8" height="8" rx="1" />
    </svg>
  ),
  cartridge: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
    </svg>
  ),
};

function Product() {
  const { isMobile, isTablet } = useBreakpoint();
  const compact = isMobile || isTablet;
  const pad = isMobile ? "60px 20px" : isTablet ? "60px 32px" : "80px 48px";
  const feats = [
    { icon: LINE_ICONS.structure,   t: "Aluminium Insulated Structure",  b: "High-grade aluminium shell with multi-layer thermal insulation for superior heat retention and daily delivery durability." },
    { icon: LINE_ICONS.pcm,         t: "PCM Thermal Energy Module",      b: "Precision-engineered Phase Change Material at TXE +78°C stores and releases heat passively — food stays 60–70°C for 4–6 hours." },
    { icon: LINE_ICONS.compartment, t: "Multi-Order Compartment",        b: "Segmented interior designed for multi-order delivery runs — keeping food separated and at temperature simultaneously." },
    { icon: LINE_ICONS.cartridge,   t: "Replaceable Heat Cartridges",    b: "Modular PCM cartridges enable quick swap-and-recharge at the kitchen. Zero downtime for high-volume operations." },
  ];

  return (
    <section id="product" style={{ padding: pad, background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: COLORS.fire, marginBottom: 14 }}>The Product</p></Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "Montserrat,sans-serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 800, color: COLORS.brand, lineHeight: 1.12, letterSpacing: "-1.5px", marginBottom: 16 }}>
            ThermalXE Hot Box.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize: compact ? 14 : 16, fontWeight: 300, color: COLORS.dim, maxWidth: 500, lineHeight: 1.75, marginBottom: 44 }}>
            Built for QSRs, cloud kitchens, and delivery fleets. Designed to handle multi-order delivery while keeping every item at temperature.
          </p>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr" : "1fr 1fr", gap: compact ? 32 : 72, alignItems: "center" }}>
          {!isMobile && (
            <Reveal dir="left">
              <div
                style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: isTablet ? 32 : 48, display: "flex", justifyContent: "center", alignItems: "center", overflow: "hidden", position: "relative", cursor: "default" }}
                onMouseEnter={e => { const img = e.currentTarget.querySelector("img"); if (img) img.style.transform = "scale(1.03) translateY(-4px)"; }}
                onMouseLeave={e => { const img = e.currentTarget.querySelector("img"); if (img) img.style.transform = "none"; }}
              >
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 50%,rgba(232,89,60,0.05) 0%,transparent 70%)", pointerEvents: "none" }} />
                <img src={BAG_IMG} alt="ThermalXE Hot Box" style={{ width: "100%", maxWidth: 340, borderRadius: 12, transition: "transform 0.5s cubic-bezier(.16,1,.3,1)", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.14))", position: "relative", zIndex: 1 }} />
              </div>
            </Reveal>
          )}

          <div>
            {isMobile && (
              <div style={{ marginBottom: 28, borderRadius: 16, overflow: "hidden", background: COLORS.bg, padding: 24 }}>
                <img src={BAG_IMG} alt="ThermalXE Hot Box" style={{ width: "100%", maxWidth: 260, display: "block", margin: "0 auto", borderRadius: 8, filter: "drop-shadow(0 12px 28px rgba(0,0,0,0.14))" }} />
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {feats.map((f, i) => (
                <Reveal key={f.t} delay={i * 0.09}>
                  <div
                    style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "14px 12px", borderRadius: 10, transition: "background 0.2s", cursor: "default" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(232,89,60,0.04)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <div style={{ width: 42, height: 42, borderRadius: 10, background: "rgba(232,89,60,0.08)", border: "1px solid rgba(232,89,60,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: COLORS.fire }}>
                      {f.icon}
                    </div>
                    <div>
                      <h4 style={{ fontFamily: "Montserrat,sans-serif", fontSize: 15, fontWeight: 700, color: COLORS.brand, marginBottom: 4 }}>{f.t}</h4>
                      <p style={{ fontSize: 13, color: COLORS.dim, lineHeight: 1.6 }}>{f.b}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PCM RANGE
───────────────────────────────────────────── */
function PCMRange() {
  const { isMobile, isTablet } = useBreakpoint();
  const pad = isMobile ? "60px 20px" : isTablet ? "60px 32px" : "80px 48px";
  const cols = isMobile ? "1fr 1fr" : isTablet ? "1fr 1fr 1fr" : "repeat(3,1fr)";

  return (
    <section id="range" style={{ padding: pad, background: COLORS.bg }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: COLORS.fire, marginBottom: 14 }}>Product Range</p></Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "Montserrat,sans-serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 800, color: COLORS.brand, lineHeight: 1.12, letterSpacing: "-1.5px", marginBottom: 16 }}>
            From +78°C to −18°C.<br />Every Cold Chain.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize: 16, fontWeight: 300, color: COLORS.dim, maxWidth: 500, lineHeight: 1.75, marginBottom: 40 }}>
            ThermalXE's PCM line covers the full spectrum — from hot food delivery to pharmaceuticals to frozen goods.
          </p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: isMobile ? 10 : 14 }}>
          {PCM_RANGE.map((c, i) => (
            <Reveal key={c.cls} delay={(i % 3) * 0.08}>
              <div
                style={{ background: "#fff", border: `1px solid ${c.border}`, borderRadius: 12, padding: isMobile ? "18px 14px" : "24px 20px", transition: "transform 0.3s, box-shadow 0.3s", cursor: "default", height: "100%" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 8px 28px ${c.shadow}`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ fontSize: isMobile ? 22 : 26, fontWeight: 800, marginBottom: 5, background: c.grad, backgroundSize: "400% 400%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", animation: "txeG 3s ease infinite" }}>{c.label}</div>
                <div style={{ fontSize: isMobile ? 12 : 14, fontWeight: 700, color: "#1A1714", marginBottom: 4 }}>{c.name}</div>
                <div style={{ fontSize: isMobile ? 11 : 12, color: COLORS.dim, lineHeight: 1.55 }}>{c.apps}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   COMPARE
───────────────────────────────────────────── */
function Compare() {
  const { isMobile, isTablet } = useBreakpoint();
  const compact = isMobile || isTablet;
  const pad = isMobile ? "60px 20px" : isTablet ? "60px 32px" : "80px 48px";

  return (
    <section id="compare" style={{ padding: pad, background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: COLORS.fire, marginBottom: 14 }}>Why It Wins</p></Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "Montserrat,sans-serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 800, color: COLORS.brand, lineHeight: 1.12, letterSpacing: "-1.5px", marginBottom: 28 }}>
            PCM Engineering<br />vs. The Alternatives.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
            <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden", minWidth: compact ? 520 : "auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: COLORS.bg, borderBottom: `1px solid ${COLORS.border}` }}>
                <div style={{ padding: "14px 16px", fontSize: 12, fontWeight: 700, color: COLORS.dim }}>Feature</div>
                <div style={{ padding: "14px 16px", fontSize: 12, fontWeight: 700, color: COLORS.fire, borderLeft: "2px solid rgba(232,89,60,0.3)", background: "rgba(232,89,60,0.02)" }}>ThermalXE</div>
                <div style={{ padding: "14px 16px", fontSize: 12, fontWeight: 700, color: COLORS.dim }}>Insulated Bags</div>
              </div>
              {COMPARE_ROWS.map(([feat, txe, other], i) => (
                <div
                  key={feat}
                  style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", borderBottom: i < COMPARE_ROWS.length - 1 ? `1px solid ${COLORS.border}` : "none", transition: "background 0.15s", cursor: "default" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(232,89,60,0.025)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <div style={{ padding: "12px 16px", fontSize: 12, color: COLORS.brand, fontWeight: 500 }}>{feat}</div>
                  <div style={{ padding: "12px 16px", fontSize: 12, color: txe.startsWith("✓") ? COLORS.fire : COLORS.dim, fontWeight: txe.startsWith("✓") ? 600 : 400, borderLeft: "2px solid rgba(232,89,60,0.18)", background: "rgba(232,89,60,0.015)" }}>{txe}</div>
                  <div style={{ padding: "12px 16px", fontSize: 12, color: other.startsWith("✕") ? "rgba(0,0,0,0.28)" : COLORS.dim }}>{other}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   COMPETITIVE LANDSCAPE
───────────────────────────────────────────── */
function Competitive() {
  const { isMobile, isTablet } = useBreakpoint();
  const compact = isMobile || isTablet;
  const pad = isMobile ? "60px 20px" : isTablet ? "60px 32px" : "80px 48px";

  return (
    <section id="landscape" style={{ padding: pad, background: COLORS.bg }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: COLORS.fire, marginBottom: 14 }}>Competitive Landscape</p></Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "Montserrat,sans-serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 800, color: COLORS.brand, lineHeight: 1.12, letterSpacing: "-1.5px", marginBottom: 16 }}>
            How ThermalXE Stacks Up<br />Against the World.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize: compact ? 14 : 16, fontWeight: 300, color: COLORS.dim, maxWidth: 500, lineHeight: 1.75, marginBottom: 40 }}>
            The PCM thermal storage space has global players — but none focused on last-mile hot food delivery in emerging markets.
          </p>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr" : "repeat(3,1fr)", gap: compact ? 14 : 18, marginBottom: 18 }}>
          {COMPETITORS.map((c, i) => (
            <Reveal key={c.name} delay={compact ? 0 : i * 0.1}>
              <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: compact ? "22px 18px" : "28px 24px", display: "flex", flexDirection: "column", gap: 16, cursor: "default" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: c.wb, border: `1px solid ${c.wbo}`, flexShrink: 0 }}>
                    <span style={{ fontFamily: "Montserrat,sans-serif", fontSize: 17, fontWeight: 800, color: c.ic }}>{c.init}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.brand, lineHeight: 1.3 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: COLORS.dim, marginTop: 2 }}>{c.origin}</div>
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".5px", padding: "3px 8px", borderRadius: 3, background: c.wb, color: c.ic, border: `1px solid ${c.wbo}`, whiteSpace: "nowrap", flexShrink: 0 }}>{c.tag}</div>
                </div>
                <p style={{ fontSize: 12, color: COLORS.dim, lineHeight: 1.65 }}>{c.desc}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6 }}>
                  {c.stats.map(([v, l]) => (
                    <div key={l} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 6px", textAlign: "center" }}>
                      <span style={{ display: "block", fontSize: 12, fontWeight: 700, color: COLORS.brand }}>{v}</span>
                      <span style={{ display: "block", fontSize: 10, color: COLORS.dim, marginTop: 2, textTransform: "uppercase" }}>{l}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background: "rgba(232,89,60,0.04)", border: "1px solid rgba(232,89,60,0.16)", borderRadius: 8, padding: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: COLORS.fire, marginBottom: 7 }}>ThermalXE Edge</div>
                  <p style={{ fontSize: 12, color: COLORS.dim, lineHeight: 1.65 }}>{c.edge}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div style={{ display: "flex", gap: compact ? 14 : 20, alignItems: "flex-start", background: "rgba(232,89,60,0.04)", border: "1px solid rgba(232,89,60,0.18)", borderRadius: 14, padding: compact ? 20 : 32 }}>
            <span style={{ fontSize: compact ? 22 : 26, flexShrink: 0, marginTop: 2 }}>⚡</span>
            <div>
              <h3 style={{ fontFamily: "Montserrat,sans-serif", fontSize: compact ? 17 : 19, fontWeight: 700, color: COLORS.brand, marginBottom: 8 }}>The Whitespace ThermalXE Owns</h3>
              <p style={{ fontSize: compact ? 13 : 14, color: COLORS.dim, lineHeight: 1.7 }}>
                Global PCM companies operate at industrial, pharmaceutical, or utility scale.{" "}
                <strong style={{ color: "#ff3333", fontWeight: 700 }}>None are purpose-built for hot food last-mile delivery in India's $15B+ food delivery market.</strong>{" "}
                ThermalXE is the first compact, modular, PCM-powered hot box designed specifically for QSRs, cloud kitchens, and delivery fleets.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   GO-TO-MARKET
───────────────────────────────────────────── */
function GTM() {
  const { isMobile, isTablet } = useBreakpoint();
  const compact = isMobile || isTablet;
  const pad = isMobile ? "60px 20px" : isTablet ? "60px 32px" : "80px 48px";
  const cols = isMobile ? "1fr 1fr" : isTablet ? "1fr 1fr" : "repeat(4,1fr)";

  return (
    <section id="gtm" style={{ padding: pad, background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: COLORS.fire, marginBottom: 14 }}>Go-To-Market</p></Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "Montserrat,sans-serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 800, color: COLORS.brand, lineHeight: 1.12, letterSpacing: "-1.5px", marginBottom: 32 }}>
            Focused Entry Strategy.
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: compact ? 10 : 14 }}>
          {GTM_CARDS.map((c, i) => (
            <Reveal key={c.n} delay={compact ? 0 : i * 0.08}>
              <div
                style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: compact ? "20px 16px" : "24px 20px", transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s", cursor: "default", height: "100%" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.fire; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(232,89,60,0.09)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: COLORS.fire, color: "#fff", fontFamily: "Montserrat,sans-serif", fontSize: 13, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>{c.n}</div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", padding: "3px 8px", borderRadius: 3, background: "rgba(232,89,60,0.08)", color: COLORS.fire, border: "1px solid rgba(232,89,60,0.18)", display: "inline-block", marginBottom: 10 }}>{c.tag}</div>
                <h4 style={{ fontFamily: "Montserrat,sans-serif", fontSize: compact ? 14 : 15, fontWeight: 700, color: COLORS.brand, marginBottom: 7 }}>{c.title}</h4>
                <p style={{ fontSize: 12, color: COLORS.dim, lineHeight: 1.6 }}>{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   CTA
───────────────────────────────────────────── */
function CTA({ onContact }) {
  const { isMobile, isTablet } = useBreakpoint();
  const compact = isMobile || isTablet;
  const pad = isMobile ? "80px 20px" : isTablet ? "80px 32px" : "110px 48px";

  return (
    <section style={{ padding: pad, background: COLORS.bg, textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 80% at 50% 50%,rgba(232,89,60,0.05) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 620, margin: "0 auto", position: "relative" }}>
        <Reveal><p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: COLORS.fire, marginBottom: 14 }}>Get In Touch</p></Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "Montserrat,sans-serif", fontSize: "clamp(28px,5vw,54px)", fontWeight: 800, color: COLORS.brand, letterSpacing: "-1.5px", lineHeight: 1.1, marginBottom: 16 }}>
            Ready to Keep<br />
            <em style={{ fontStyle: "normal", color: COLORS.fire }}>Every Delivery</em><br />
            Hot?
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize: compact ? 15 : 17, color: COLORS.dim, marginBottom: 32, lineHeight: 1.7 }}>
            Whether you're a restaurant, delivery platform, or investor — we'd love to show you ThermalXE in action.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <button
            onClick={onContact}
            style={{ background: COLORS.fire, color: "#fff", padding: compact ? "14px 36px" : "17px 46px", border: "none", borderRadius: 4, fontFamily: "Montserrat,sans-serif", fontSize: compact ? 14 : 16, fontWeight: 700, cursor: "pointer" }}
          >
            Get In Touch →
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer() {
  const { isMobile } = useBreakpoint();
  return (
    <footer
      style={{
        background: "#fff", borderTop: `1px solid ${COLORS.border}`,
        padding: isMobile ? "20px 20px" : "18px 48px",
        display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
      }}
    >
      <Logo h={isMobile ? 28 : 36} />
      <p style={{ fontSize: 12, color: COLORS.dim }}>© {new Date().getFullYear()} ThermalXE. All rights reserved.</p>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   CONTACT MODAL
───────────────────────────────────────────── */
const validators = {
  req:   v => !v?.trim() ? "Required" : "",
  email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v?.trim() || "") ? "Enter a valid email" : "",
  phone: v => v && !/^[+\d\s()-]{7,20}$/.test(v) ? "Enter a valid phone" : "",
  sel:   v => !v ? "Please select" : "",
};

const inpStyle = err => ({
  border: `1.5px solid ${err ? "#dc2626" : "rgba(0,0,0,0.1)"}`,
  borderRadius: 6, padding: "10px 14px",
  fontFamily: "Montserrat,sans-serif", fontSize: 13, color: "#1A1714",
  background: "#fff", outline: "none", width: "100%", boxSizing: "border-box",
  transition: "border-color 0.2s",
});

const selStyle = err => ({
  ...inpStyle(err), cursor: "pointer", appearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23A09D97' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
});

function FieldGroup({ label, required, error, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: "rgba(5,44,101,0.75)", marginBottom: 6 }}>
        {label}{required && <span style={{ color: COLORS.fire }}> *</span>}
      </label>
      {children}
      {error && <p style={{ color: "#dc2626", fontSize: 11, marginTop: 4 }}>{error}</p>}
    </div>
  );
}

function SuccessScreen({ icon, title, body }) {
  return (
    <div style={{ textAlign: "center", padding: "32px 16px" }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>{icon}</div>
      <h3 style={{ fontFamily: "Montserrat,sans-serif", fontSize: 20, fontWeight: 800, color: COLORS.brand, marginBottom: 8 }}>{title}</h3>
      <p style={{ fontSize: 14, color: COLORS.dim, lineHeight: 1.6 }}>{body}</p>
    </div>
  );
}

const INIT_FORMS = {
  demo:     { firstName: "", lastName: "", email: "", phone: "", businessType: "", company: "", demoDate: "", notes: "" },
  inquiry:  { name: "", phone: "", email: "", product: "", quantity: "", city: "", message: "" },
  investor: { name: "", email: "", org: "", investorType: "", message: "" },
};

function ContactModal({ open, onClose }) {
  const [tab, setTab]       = useState("demo");
  const [forms, setForms]   = useState(INIT_FORMS);
  const [errs, setErrs]     = useState({ demo: {}, inquiry: {}, investor: {} });
  const [done, setDone]     = useState({ demo: false, inquiry: false, investor: false });
  const [loading, setLoading] = useState(false);
  const { isMobile } = useBreakpoint();

  if (!open) return null;

  const setField = (t, k, v) => setForms(p => ({ ...p, [t]: { ...p[t], [k]: v } }));
  const clearErr = (t, k) => setErrs(p => p[t][k] ? ({ ...p, [t]: { ...p[t], [k]: "" } }) : p);

  const validateDemo = () => {
    const f = forms.demo;
    const e = {
      firstName: validators.req(f.firstName),
      lastName:  validators.req(f.lastName),
      email:     validators.req(f.email) || validators.email(f.email),
      businessType: validators.sel(f.businessType),
      company:   validators.req(f.company),
    };
    setErrs(p => ({ ...p, demo: e }));
    return !Object.values(e).some(Boolean);
  };

  const validateInquiry = () => {
    const f = forms.inquiry;
    const e = {
      name:    validators.req(f.name),
      phone:   validators.req(f.phone) || validators.phone(f.phone),
      email:   validators.req(f.email) || validators.email(f.email),
      product: validators.sel(f.product),
    };
    setErrs(p => ({ ...p, inquiry: e }));
    return !Object.values(e).some(Boolean);
  };

  const validateInvestor = () => {
    const f = forms.investor;
    const e = {
      name:         validators.req(f.name),
      email:        validators.req(f.email) || validators.email(f.email),
      investorType: validators.sel(f.investorType),
    };
    setErrs(p => ({ ...p, investor: e }));
    return !Object.values(e).some(Boolean);
  };

  const submit = async (t) => {
    const ok = { demo: validateDemo, inquiry: validateInquiry, investor: validateInvestor }[t]();
    if (!ok) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setDone(p => ({ ...p, [t]: true }));
    setLoading(false);
  };

  const tabStyle = id => ({
    padding: "12px 14px", fontFamily: "Montserrat,sans-serif", fontSize: 11, fontWeight: 700,
    textTransform: "uppercase", letterSpacing: "0.5px", cursor: "pointer",
    color: tab === id ? COLORS.fire : COLORS.dim,
    background: "none", border: "none",
    borderBottom: `2px solid ${tab === id ? COLORS.fire : "transparent"}`,
    marginBottom: -2, whiteSpace: "nowrap",
    transition: "color 0.2s",
  });

  const gridRow = isMobile ? {} : { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 };
  const submitBtn = (label, t) => (
    <button
      disabled={loading}
      onClick={() => submit(t)}
      style={{ background: loading ? "#A09D97" : COLORS.fire, color: "#fff", border: "none", borderRadius: 6, padding: "13px 24px", fontFamily: "Montserrat,sans-serif", fontSize: 13, fontWeight: 700, cursor: loading ? "default" : "pointer", width: "100%", marginTop: 4 }}
    >
      {loading ? "Sending…" : label}
    </button>
  );

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{ position: "fixed", inset: 0, background: "rgba(5,12,30,0.62)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: isMobile ? 12 : 16, backdropFilter: "blur(6px)" }}
    >
      <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 540, boxShadow: "0 28px 72px rgba(5,12,30,0.28)", maxHeight: "92vh", overflowY: "auto", position: "relative" }}>
        <button
          onClick={onClose}
          style={{ position: "absolute", top: 14, right: 14, background: "#f0ede8", border: "none", borderRadius: "50%", width: 30, height: 30, cursor: "pointer", fontSize: 14, color: COLORS.dim, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}
          aria-label="Close"
        >
          ✕
        </button>

        <div style={{ padding: "28px 24px 0" }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "2.5px", textTransform: "uppercase", color: COLORS.fire, marginBottom: 8 }}>ThermalXE</p>
          <h2 style={{ fontFamily: "Montserrat,sans-serif", fontSize: 22, fontWeight: 800, color: COLORS.brand, marginBottom: 6 }}>Let's Connect</h2>
          <p style={{ fontSize: 13, color: COLORS.dim, marginBottom: 18 }}>Choose how you'd like to reach us — we respond within 24 hours.</p>
          <div style={{ display: "flex", borderBottom: `2px solid ${COLORS.border}`, marginLeft: -24, marginRight: -24, paddingLeft: 24, gap: 2, overflowX: "auto" }}>
            {[["demo", "🎬 Demo"], ["inquiry", "📦 Inquiry"], ["investor", "💼 Investor"]].map(([id, lbl]) => (
              <button key={id} onClick={() => setTab(id)} style={tabStyle(id)}>{lbl}</button>
            ))}
          </div>
        </div>

        <div style={{ padding: "20px 24px 28px" }}>
          {/* DEMO TAB */}
          {tab === "demo" && (done.demo
            ? <SuccessScreen icon="🎉" title="Demo Booked!" body="We'll reach out within 24 hours to confirm your demo slot." />
            : <>
                <div style={gridRow}>
                  <FieldGroup label="First Name" required error={errs.demo.firstName}>
                    <input style={inpStyle(errs.demo.firstName)} placeholder="Rajan" value={forms.demo.firstName} onChange={e => { setField("demo", "firstName", e.target.value); clearErr("demo", "firstName"); }} />
                  </FieldGroup>
                  <FieldGroup label="Last Name" required error={errs.demo.lastName}>
                    <input style={inpStyle(errs.demo.lastName)} placeholder="Jaiswar" value={forms.demo.lastName} onChange={e => { setField("demo", "lastName", e.target.value); clearErr("demo", "lastName"); }} />
                  </FieldGroup>
                </div>
                <FieldGroup label="Work Email" required error={errs.demo.email}>
                  <input type="email" style={inpStyle(errs.demo.email)} placeholder="rajan@restaurant.com" value={forms.demo.email} onChange={e => { setField("demo", "email", e.target.value); clearErr("demo", "email"); }} />
                </FieldGroup>
                <div style={gridRow}>
                  <FieldGroup label="Phone" error={errs.demo.phone}>
                    <input type="tel" style={inpStyle(errs.demo.phone)} placeholder="+91 98765 43210" value={forms.demo.phone} onChange={e => { setField("demo", "phone", e.target.value); clearErr("demo", "phone"); }} />
                  </FieldGroup>
                  <FieldGroup label="Business Type" required error={errs.demo.businessType}>
                    <select style={selStyle(errs.demo.businessType)} value={forms.demo.businessType} onChange={e => { setField("demo", "businessType", e.target.value); clearErr("demo", "businessType"); }}>
                      <option value="">Select type</option>
                      {["QSR Chain", "Cloud Kitchen", "Standalone Restaurant", "Delivery Platform", "Other"].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </FieldGroup>
                </div>
                <FieldGroup label="Company / Restaurant Name" required error={errs.demo.company}>
                  <input style={inpStyle(errs.demo.company)} placeholder="Your business name" value={forms.demo.company} onChange={e => { setField("demo", "company", e.target.value); clearErr("demo", "company"); }} />
                </FieldGroup>
                <FieldGroup label="Preferred Demo Date">
                  <input type="date" style={inpStyle(false)} value={forms.demo.demoDate} onChange={e => setField("demo", "demoDate", e.target.value)} />
                </FieldGroup>
                <FieldGroup label="Anything specific you'd like to see?">
                  <textarea style={{ ...inpStyle(false), minHeight: 72, lineHeight: 1.55, resize: "vertical" }} placeholder="e.g. Heat retention tests..." value={forms.demo.notes} onChange={e => setField("demo", "notes", e.target.value)} />
                </FieldGroup>
                {submitBtn("Request a Demo →", "demo")}
                <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${COLORS.border}`, textAlign: "center" }}>
                  <a href="mailto:info@thermalxe.com" style={{ fontSize: 12, color: COLORS.dim }}>📧 info@thermalxe.com</a>
                </div>
              </>
          )}

          {/* INQUIRY TAB */}
          {tab === "inquiry" && (done.inquiry
            ? <SuccessScreen icon="✅" title="Inquiry Received!" body="Our team will get back to you with product details and pricing within 24 hours." />
            : <>
                <div style={gridRow}>
                  <FieldGroup label="Full Name" required error={errs.inquiry.name}>
                    <input style={inpStyle(errs.inquiry.name)} placeholder="Your name" value={forms.inquiry.name} onChange={e => { setField("inquiry", "name", e.target.value); clearErr("inquiry", "name"); }} />
                  </FieldGroup>
                  <FieldGroup label="Phone" required error={errs.inquiry.phone}>
                    <input type="tel" style={inpStyle(errs.inquiry.phone)} placeholder="+91 98765 43210" value={forms.inquiry.phone} onChange={e => { setField("inquiry", "phone", e.target.value); clearErr("inquiry", "phone"); }} />
                  </FieldGroup>
                </div>
                <FieldGroup label="Email" required error={errs.inquiry.email}>
                  <input type="email" style={inpStyle(errs.inquiry.email)} placeholder="you@company.com" value={forms.inquiry.email} onChange={e => { setField("inquiry", "email", e.target.value); clearErr("inquiry", "email"); }} />
                </FieldGroup>
                <div style={gridRow}>
                  <FieldGroup label="Product of Interest" required error={errs.inquiry.product}>
                    <select style={selStyle(errs.inquiry.product)} value={forms.inquiry.product} onChange={e => { setField("inquiry", "product", e.target.value); clearErr("inquiry", "product"); }}>
                      <option value="">Select product</option>
                      {["TXE +78 (Hot Food)", "TXE +30 (Smart Building)", "TXE +18 (Hatchery)", "TXE +5 (Pharma)", "TXE -1 (Dairy)", "TXE -18 (Frozen)", "Custom"].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </FieldGroup>
                  <FieldGroup label="Approx. Quantity">
                    <input style={inpStyle(false)} placeholder="e.g. 100 units" value={forms.inquiry.quantity} onChange={e => setField("inquiry", "quantity", e.target.value)} />
                  </FieldGroup>
                </div>
                <FieldGroup label="City / Region">
                  <input style={inpStyle(false)} placeholder="Mumbai, Delhi…" value={forms.inquiry.city} onChange={e => setField("inquiry", "city", e.target.value)} />
                </FieldGroup>
                <FieldGroup label="Additional Requirements">
                  <textarea style={{ ...inpStyle(false), minHeight: 72, lineHeight: 1.55, resize: "vertical" }} placeholder="Custom branding, bulk pricing…" value={forms.inquiry.message} onChange={e => setField("inquiry", "message", e.target.value)} />
                </FieldGroup>
                {submitBtn("Submit Inquiry →", "inquiry")}
              </>
          )}

          {/* INVESTOR TAB */}
          {tab === "investor" && (done.investor
            ? <SuccessScreen icon="🤝" title="Thank You!" body="We'll share our pitch deck and reach out within 48 hours." />
            : <>
                <div style={gridRow}>
                  <FieldGroup label="Full Name" required error={errs.investor.name}>
                    <input style={inpStyle(errs.investor.name)} placeholder="Your name" value={forms.investor.name} onChange={e => { setField("investor", "name", e.target.value); clearErr("investor", "name"); }} />
                  </FieldGroup>
                  <FieldGroup label="Email" required error={errs.investor.email}>
                    <input type="email" style={inpStyle(errs.investor.email)} placeholder="you@fund.com" value={forms.investor.email} onChange={e => { setField("investor", "email", e.target.value); clearErr("investor", "email"); }} />
                  </FieldGroup>
                </div>
                <FieldGroup label="Organisation / Fund">
                  <input style={inpStyle(false)} placeholder="e.g. Sequoia India" value={forms.investor.org} onChange={e => setField("investor", "org", e.target.value)} />
                </FieldGroup>
                <FieldGroup label="Investor Type" required error={errs.investor.investorType}>
                  <select style={selStyle(errs.investor.investorType)} value={forms.investor.investorType} onChange={e => { setField("investor", "investorType", e.target.value); clearErr("investor", "investorType"); }}>
                    <option value="">Select type</option>
                    {["Angel Investor", "Venture Capital", "Family Office", "Strategic / Corporate", "Other"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </FieldGroup>
                <FieldGroup label="Message / Investment Thesis">
                  <textarea style={{ ...inpStyle(false), minHeight: 80, lineHeight: 1.55, resize: "vertical" }} placeholder="Tell us what excites you about ThermalXE…" value={forms.investor.message} onChange={e => setField("investor", "message", e.target.value)} />
                </FieldGroup>
                {submitBtn("Send Introduction →", "investor")}
              </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   GLOBAL CSS INJECTION
───────────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Montserrat', sans-serif;
    overflow-x: hidden;
    background: #F7F5F2;
    -webkit-font-smoothing: antialiased;
  }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #f0ede8; }
  ::-webkit-scrollbar-thumb { background: #E8593C; border-radius: 3px; }

  @keyframes txPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.5; transform: scale(0.7); }
  }

  @keyframes txeG {
    0%, 100% { background-position: 0% 50%; }
    50%       { background-position: 100% 50%; }
  }
`;

/* ─────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────── */
export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal  = useCallback(() => setModalOpen(true),  []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  /* Inject global CSS */
  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.id = "txe-global-css";
    styleEl.textContent = GLOBAL_CSS;
    if (!document.getElementById("txe-global-css")) {
      document.head.appendChild(styleEl);
    }
    return () => { const el = document.getElementById("txe-global-css"); if (el) el.remove(); };
  }, []);

  /* Inject favicon */
  useEffect(() => {
    const existing = document.querySelector("link[rel='icon']");
    if (existing) existing.remove();

    const link = document.createElement("link");
    link.rel  = "icon";
    link.type = "image/svg+xml";
    link.href = FAVICON_SVG;
    document.head.appendChild(link);

    return () => { link.remove(); };
  }, []);

  /* Lock body scroll when modal is open */
  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modalOpen]);

  return (
    <div style={{ fontFamily: "Montserrat,sans-serif", background: "#F7F5F2", overflowX: "hidden" }}>
      <ScrollProgress />
      <Nav onContact={openModal} />

      <main>
        <Hero       onContact={openModal} />
        <Problem />
        <HowItWorks />
        <Product />
        <PCMRange />
        <Compare />
        <Competitive />
        <GTM />
        <CTA        onContact={openModal} />
      </main>

      <Footer />
      <ContactModal open={modalOpen} onClose={closeModal} />
    </div>
  );
}

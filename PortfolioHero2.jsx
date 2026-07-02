
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────────────
   PROJECT DATA
───────────────────────────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: "kora",
    title: "Kora",
    category: "Consulting Site",
  },
  {
    id: "kyma",
    title: "KYMA",
    category: "AI Agency",
  },
  {
    id: "mugen",
    title: "Mugen Studio",
    category: "Design Studio",
  },
  {
    id: "artim",
    title: "ARTIM",
    category: "Performance Brand",
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   CARD VISUALS
───────────────────────────────────────────────────────────────────────────── */
function KoraCard() {
  return (
    <div
      className="w-full h-full rounded-2xl overflow-hidden relative"
      style={{
        background: "linear-gradient(145deg, #7ecfe8 0%, #aad8ef 25%, #d4eefd 45%, #f6a96a 75%, #e0693a 100%)",
      }}
    >
      {/* Browser bar */}
      <div className="absolute top-0 left-0 right-0 h-7 bg-white/25 backdrop-blur-sm flex items-center px-3 gap-2 z-10">
        <div className="flex gap-1.5">
          {[0,1,2].map(i=><div key={i} className="w-2 h-2 rounded-full bg-white/50"/>)}
        </div>
        <div className="flex-1 h-3 bg-white/20 rounded max-w-[110px]"/>
        <div className="ml-auto flex gap-2">
          {[0,1,2,3].map(i=><div key={i} className="w-9 h-3 bg-white/20 rounded"/>)}
        </div>
      </div>
      {/* Flower gradient blob */}
      <div className="absolute inset-0 z-0" style={{
        background:"radial-gradient(ellipse 75% 85% at 85% 30%, #f4a26a 0%, #e04c1a 45%, transparent 70%)"
      }}/>
      {/* Text content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        <p className="text-white font-bold text-sm leading-snug drop-shadow-lg mb-3">
          Your growth partner for<br/>companies ready to scale.
        </p>
        <div className="flex items-center gap-1.5 mb-2">
          {[0,1,2,3].map(i=>(
            <div key={i} className="w-5 h-5 rounded-full border border-white/40 bg-white/30"/>
          ))}
          <span className="text-white/70 text-[9px] ml-1">47k+ clients</span>
        </div>
        <div className="flex gap-2">
          {["alphawolf","shopify","xgravit"].map(b=>(
            <span key={b} className="text-white/50 text-[8px] font-mono uppercase">{b}</span>
          ))}
        </div>
      </div>
      {/* Profile card widget */}
      <div className="absolute bottom-10 right-3 w-24 bg-black/35 backdrop-blur rounded-lg p-2 z-20">
        <div className="w-10 h-10 rounded-md bg-zinc-700 mb-1.5 overflow-hidden flex items-center justify-center text-lg">🧑‍💼</div>
        <p className="text-white text-[9px] font-semibold">David R.</p>
        <p className="text-white/50 text-[8px]">CEO, Kora</p>
        <p className="text-lime-400 text-[8px] font-bold mt-0.5">47% ↑</p>
      </div>
      <Badge/>
    </div>
  );
}

function KymaCard() {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden relative"
      style={{background:"linear-gradient(145deg,#080808 0%,#0e0e0e 50%,#101a00 85%,#162200 100%)"}}>
      <div className="absolute top-0 left-0 right-0 h-7 bg-white/5 flex items-center px-3 gap-2 z-10">
        <div className="flex gap-1.5">
          {[0,1].map(i=><div key={i} className="w-2 h-2 rounded-full bg-white/15"/>)}
        </div>
        <span className="text-white/20 text-[8px] ml-auto font-mono">kyma.ai</span>
      </div>
      {/* KYMA ghost text */}
      <div className="absolute bottom-0 left-0 right-0 h-20 flex items-end overflow-hidden z-0">
        <span className="font-black text-[72px] leading-none tracking-tighter" style={{color:"rgba(255,255,255,0.06)"}}>KYMA</span>
      </div>
      {/* Hexagon */}
      <div className="absolute top-8 right-3 z-10">
        <svg width="55" height="55" viewBox="0 0 55 55">
          <polygon points="27,4 49,16 49,39 27,51 5,39 5,16" fill="rgba(163,230,53,0.08)" stroke="#a3e635" strokeWidth="1.5"/>
          <polygon points="27,11 42,20 42,34 27,43 12,34 12,20" fill="none" stroke="#a3e635" strokeWidth="0.8" opacity="0.5"/>
        </svg>
      </div>
      <div className="absolute top-9 right-5 w-2.5 h-2.5 rounded-full bg-lime-400 z-20"/>
      {/* Content */}
      <div className="absolute top-9 left-4 right-20 z-10">
        <p className="text-white font-black text-xs leading-tight">
          SCALE YOUR OPERATIONS <span className="text-lime-400">[10X]</span><br/>
          WITHOUT HIRING <span className="text-lime-400">[100]</span> PEOPLE.
        </p>
        <p className="text-white/35 text-[9px] mt-1.5 leading-relaxed">
          We build custom AI systems that benefit your operations so you can focus on growth.
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex gap-0.5">{[0,0,0,0,0].map((_,i)=><span key={i} className="text-yellow-400 text-[8px]">★</span>)}</div>
          <span className="text-white/30 text-[8px]">4.9 rating</span>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 flex gap-3 z-10">
        {["Babait","Lightspeed","Cloudline"].map(b=>(
          <span key={b} className="text-white/25 text-[8px]">{b}</span>
        ))}
      </div>
      <Badge/>
    </div>
  );
}

function MugenCard() {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden relative"
      style={{background:"linear-gradient(145deg,#0d0d0d 0%,#141414 60%,#0a0a0a 100%)"}}>
      {/* Orbs */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {[
          {w:110,h:110,x:8,y:58},{w:85,h:85,x:58,y:18},
          {w:65,h:65,x:38,y:72},{w:48,h:48,x:78,y:62},
        ].map((o,i)=>(
          <div key={i} className="absolute rounded-full"
            style={{
              width:o.w,height:o.h,left:`${o.x}%`,top:`${o.y}%`,
              transform:"translate(-50%,-50%)",
              background:"radial-gradient(circle, #252525 0%, #111 55%, transparent 100%)",
              boxShadow:"inset 0 4px 24px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.5)"
            }}
          />
        ))}
      </div>
      <div className="absolute top-0 left-0 right-0 h-7 bg-white/4 flex items-center justify-between px-3 z-10">
        <span className="text-white/30 text-[8px] font-bold">MUGEN®</span>
        <div className="flex gap-3">{["Team","Work","Go"].map(x=><span key={x} className="text-white/20 text-[8px]">{x}</span>)}</div>
      </div>
      {/* Title center */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center">
          <h2 className="font-black text-white leading-none tracking-tight" style={{fontSize:"clamp(24px,6vw,44px)"}}>
            MUGEN<br/>STUDIO
          </h2>
        </div>
      </div>
      {/* Bottom card */}
      <div className="absolute bottom-3 right-3 w-28 bg-zinc-800/90 backdrop-blur rounded-xl p-2 z-20 shadow-2xl">
        <div className="w-full h-8 bg-zinc-700 rounded-md mb-1.5 flex items-center justify-center overflow-hidden text-xs">📸</div>
        <p className="text-white text-[8px] font-semibold">Sarah Park</p>
        <p className="text-white/40 text-[7px]">Design Lead</p>
        <div className="mt-1.5 bg-zinc-700 rounded px-1.5 py-1 text-center">
          <span className="text-white text-[7px] font-medium">Book · $1k/Mo</span>
        </div>
      </div>
      {/* Bottom logos */}
      <div className="absolute bottom-4 left-3 flex flex-wrap gap-1.5 z-10 max-w-[55%]">
        {["AlphaWolf","Brwynfield","NaluSo"].map(b=>(
          <span key={b} className="text-white/20 text-[7px]">{b}</span>
        ))}
      </div>
      <Badge/>
    </div>
  );
}

function ArtimCard() {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden relative"
      style={{background:"linear-gradient(145deg,#0a0a0a 0%,#141414 50%,#0c0c0c 100%)"}}>
      {/* Subtle face/body silhouette */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0" style={{
          background:"radial-gradient(ellipse 45% 100% at 72% 45%, #2a2a2a 0%, #1a1a1a 30%, transparent 70%)"
        }}/>
        <div className="absolute right-0 top-0 bottom-0 w-2/3" style={{
          background:"linear-gradient(to left, rgba(30,30,30,0.8) 0%, transparent 60%)"
        }}/>
      </div>
      <div className="absolute top-0 left-0 right-0 h-7 bg-white/4 flex items-center justify-between px-3 z-10">
        <span className="text-white/30 text-[8px] uppercase tracking-widest font-mono">Free Standard Shipping</span>
        <div className="flex gap-3">
          {["About","Journal","Contact"].map(x=><span key={x} className="text-white/20 text-[8px]">{x}</span>)}
        </div>
      </div>
      {/* Big text */}
      <div className="absolute top-10 left-4 z-10">
        <p className="font-black text-white leading-none" style={{fontSize:"clamp(18px,4.5vw,28px)"}}>
          BUILT<br/>FOR REAL<br/>PERFORMANCE
        </p>
        <p className="text-white/30 text-[9px] mt-2 max-w-[90px] leading-relaxed">
          We craft considered essentials embracing thoughtful design principles.
        </p>
      </div>
      {/* Right column detail */}
      <div className="absolute top-10 right-4 z-10 max-w-[80px]">
        <p className="text-white/20 text-[8px] leading-relaxed">
          We craft considered essentials that embody the principles of thoughtful design.
        </p>
      </div>
      <Badge/>
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 bg-black/45 backdrop-blur-sm rounded-md px-2 py-1 z-30">
      <div className="w-3 h-3 rounded-sm bg-blue-500"/>
      <span className="text-white text-[9px] font-semibold">LaunchNow</span>
    </div>
  );
}

const CARD_COMPONENTS = [KoraCard, KymaCard, MugenCard, ArtimCard];

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────────────────────── */
export default function PortFolioHero2() {
  const containerRef = useRef(null);
  const [dims, setDims] = useState({ vw: 1440, vh: 900 });

  useEffect(() => {
    const update = () => setDims({ vw: window.innerWidth, vh: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { vw, vh } = dims;
  const isMobile = vw < 640;
  const isTablet = vw >= 640 && vw < 1024;

  /* ── Scroll ── */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 55, damping: 16, restDelta: 0.001 });

  /* ── Hero text ── */
  const heroOpacity = useTransform(progress, [0, 0.3], [1, 0]);
  const heroX      = useTransform(progress, [0, 0.3], [0, isMobile ? -30 : -60]);

  /* ── Work label ── */
  const workOpacity = useTransform(progress, [0.38, 0.62], [0, 1]);
  const workY       = useTransform(progress, [0.38, 0.62], [28, 0]);

  /* ── Bottom bar ── */
  const barOpacity = useTransform(progress, [0, 0.22], [1, 0]);

  /* ──────────────────────────────────────────────────────────────
     GEOMETRY
  ────────────────────────────────────────────────────────────── */
  // Fan card size (hero state)
  const fcW = isMobile ? 170 : isTablet ? 240 : 310;
  const fcH = isMobile ? 108 : isTablet ? 152 : 196;

  // Grid card size (work state)
  const gap = isMobile ? 10 : 18;
  const gcW = isMobile ? Math.min(vw - 32, 380) : isTablet ? (vw - 48 - gap) / 2 : 440;
  const gcH = isMobile ? 220 : isTablet ? 255 : 288;

  // Fan anchor — right half of screen, vertically centered
  // Expressed as offset from screen center (vw/2, vh/2)
  const fanCX = isMobile ? 0 : isTablet ? vw * 0.13 : vw * 0.12;
  const fanCY = isMobile ? -vh * 0.06 : 0;

  // Fan positions for each card (offset from fan center)
  //  [Kora front-center, KYMA mid-left, Mugen back-left, ARTIM back-right]
  const fan = [
    { dx:  12, dy:  -8, r:  3, z: 40, s: 1.00 },   // 0 Kora — topmost
    { dx: -50, dy:  14, r: -8, z: 30, s: 0.96 },   // 1 KYMA
    { dx: -105, dy: 24, r:-16, z: 20, s: 0.91 },   // 2 Mugen
    { dx:  68,  dy:  6, r: 11, z: 10, s: 0.91 },   // 3 ARTIM
  ];

  // Grid positions (offset from screen center, cards translated -50% -50%)
  // 2×2 desktop/tablet; 1 col mobile
  const grid = isMobile
    ? [0,1,2,3].map(i=>({ gx: 0, gy: (i-1.5)*(gcH+gap), gw: gcW, gh: gcH }))
    : [
        { gx: -(gcW/2+gap/2), gy: -(gcH/2+gap/2), gw: gcW, gh: gcH }, // 0 Kora top-left
        { gx:  (gcW/2+gap/2), gy: -(gcH/2+gap/2), gw: gcW, gh: gcH }, // 1 KYMA top-right
        { gx: -(gcW/2+gap/2), gy:  (gcH/2+gap/2), gw: gcW, gh: gcH }, // 2 Mugen bottom-left
        { gx:  (gcW/2+gap/2), gy:  (gcH/2+gap/2), gw: gcW, gh: gcH }, // 3 ARTIM bottom-right
      ];

  /* ──────────────────────────────────────────────────────────────
     PER-CARD TRANSFORMS  (all hooks called unconditionally at top level)
  ────────────────────────────────────────────────────────────── */
  // Card 0
  const c0start = 0.10, c0end = 0.68;
  const c0x  = useTransform(progress, [c0start,c0end], [fanCX+fan[0].dx, grid[0].gx]);
  const c0y  = useTransform(progress, [c0start,c0end], [fanCY+fan[0].dy, grid[0].gy]);
  const c0r  = useTransform(progress, [c0start,c0end], [fan[0].r, 0]);
  const c0s  = useTransform(progress, [c0start,c0end], [fan[0].s, 1]);
  const c0w  = useTransform(progress, [c0start,c0end], [fcW, grid[0].gw]);
  const c0h  = useTransform(progress, [c0start,c0end], [fcH, grid[0].gh]);
  const c0lo = useTransform(progress, [c0end-0.08, c0end+0.06], [0, 1]);
  const c0ly = useTransform(progress, [c0end-0.08, c0end+0.06], [12, 0]);

  // Card 1
  const c1start = 0.14, c1end = 0.71;
  const c1x  = useTransform(progress, [c1start,c1end], [fanCX+fan[1].dx, grid[1].gx]);
  const c1y  = useTransform(progress, [c1start,c1end], [fanCY+fan[1].dy, grid[1].gy]);
  const c1r  = useTransform(progress, [c1start,c1end], [fan[1].r, 0]);
  const c1s  = useTransform(progress, [c1start,c1end], [fan[1].s, 1]);
  const c1w  = useTransform(progress, [c1start,c1end], [fcW, grid[1].gw]);
  const c1h  = useTransform(progress, [c1start,c1end], [fcH, grid[1].gh]);
  const c1lo = useTransform(progress, [c1end-0.08, c1end+0.06], [0, 1]);
  const c1ly = useTransform(progress, [c1end-0.08, c1end+0.06], [12, 0]);

  // Card 2
  const c2start = 0.18, c2end = 0.74;
  const c2x  = useTransform(progress, [c2start,c2end], [fanCX+fan[2].dx, grid[2].gx]);
  const c2y  = useTransform(progress, [c2start,c2end], [fanCY+fan[2].dy, grid[2].gy]);
  const c2r  = useTransform(progress, [c2start,c2end], [fan[2].r, 0]);
  const c2s  = useTransform(progress, [c2start,c2end], [fan[2].s, 1]);
  const c2w  = useTransform(progress, [c2start,c2end], [fcW, grid[2].gw]);
  const c2h  = useTransform(progress, [c2start,c2end], [fcH, grid[2].gh]);
  const c2lo = useTransform(progress, [c2end-0.08, c2end+0.06], [0, 1]);
  const c2ly = useTransform(progress, [c2end-0.08, c2end+0.06], [12, 0]);

  // Card 3
  const c3start = 0.22, c3end = 0.77;
  const c3x  = useTransform(progress, [c3start,c3end], [fanCX+fan[3].dx, grid[3].gx]);
  const c3y  = useTransform(progress, [c3start,c3end], [fanCY+fan[3].dy, grid[3].gy]);
  const c3r  = useTransform(progress, [c3start,c3end], [fan[3].r, 0]);
  const c3s  = useTransform(progress, [c3start,c3end], [fan[3].s, 1]);
  const c3w  = useTransform(progress, [c3start,c3end], [fcW, grid[3].gw]);
  const c3h  = useTransform(progress, [c3start,c3end], [fcH, grid[3].gh]);
  const c3lo = useTransform(progress, [c3end-0.08, c3end+0.06], [0, 1]);
  const c3ly = useTransform(progress, [c3end-0.08, c3end+0.06], [12, 0]);

  const cardData = [
    { x:c0x, y:c0y, r:c0r, s:c0s, w:c0w, h:c0h, lo:c0lo, ly:c0ly, z:fan[0].z },
    { x:c1x, y:c1y, r:c1r, s:c1s, w:c1w, h:c1h, lo:c1lo, ly:c1ly, z:fan[1].z },
    { x:c2x, y:c2y, r:c2r, s:c2s, w:c2w, h:c2h, lo:c2lo, ly:c2ly, z:fan[2].z },
    { x:c3x, y:c3y, r:c3r, s:c3s, w:c3w, h:c3h, lo:c3lo, ly:c3ly, z:fan[3].z },
  ];

  /* ─────────────────────────────────────────────────────────────────────── */
  const pl = isMobile ? "1.25rem" : isTablet ? "2.5rem" : "5rem";

  return (
    <div ref={containerRef} style={{ height: "310vh" }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden" style={{ backgroundColor: "#eeece9" }}>

        {/* Noise texture */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch"/>
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)"/>
        </svg>

        {/* ═══════════════════════════════════════════
            HERO TEXT (left side)
        ═══════════════════════════════════════════ */}
        <motion.div
          className="absolute top-0 left-0 bottom-0 flex flex-col justify-center z-20 pointer-events-none"
          style={{
            opacity: heroOpacity,
            x: heroX,
            paddingLeft: pl,
            paddingRight: "1.5rem",
            maxWidth: isMobile ? "100%" : "52%",
          }}
        >
          {/* Badge */}
          <motion.div
            className="mb-7 self-start pointer-events-auto"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200/90 bg-white/90 backdrop-blur shadow-sm">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"/>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"/>
              </span>
              <span className="text-[13px] font-medium text-zinc-700">Available for August&rsquo;25</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-black leading-[0.92] tracking-[-0.03em] text-zinc-400"
                style={{ fontSize: "clamp(2.4rem, 7vw, 6rem)" }}>
              Design that
            </h1>
            <h1 className="font-black leading-[0.92] tracking-[-0.03em] text-zinc-900 mb-5"
                style={{ fontSize: "clamp(2.4rem, 7vw, 6rem)" }}>
              delivers results.
            </h1>

            <p className="text-zinc-500 leading-relaxed mb-8 max-w-[400px]"
               style={{ fontSize: "clamp(0.875rem, 1.3vw, 1rem)" }}>
              <strong className="font-bold text-zinc-800">
                Strategic design that drives growth, not just looks good.
              </strong>{" "}
              I create everything your brand needs to attract customers and turn them into sales.
            </p>

            <motion.button
              className="pointer-events-auto flex items-center gap-3 px-5 py-3 rounded-full bg-zinc-900 text-white font-semibold shadow-lg"
              style={{ fontSize: "clamp(0.8rem, 1.1vw, 0.9rem)" }}
              whileHover={{ scale: 1.04, backgroundColor: "#27272a" }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-sm shrink-0">
                🙋
              </div>
              Book a call with me
            </motion.button>
          </motion.div>
        </motion.div>

        {/* ═══════════════════════════════════════════
            "SELECTED WORK" heading
        ═══════════════════════════════════════════ */}
        <motion.div
          className="absolute z-30 pointer-events-none"
          style={{
            opacity: workOpacity,
            y: workY,
            top: isMobile ? "1rem" : "1.75rem",
            left: pl,
          }}
        >
          <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 font-semibold mb-0.5">
            Selected Work
          </p>
          <h2 className="font-black text-zinc-900 tracking-tight leading-none"
              style={{ fontSize: "clamp(1.3rem, 2.5vw, 2rem)" }}>
            Projects
          </h2>
        </motion.div>

        {/* ═══════════════════════════════════════════
            CARDS  — anchored at screen center
        ═══════════════════════════════════════════ */}
        <div
          className="absolute pointer-events-none"
          style={{ left: "50%", top: "50%", width: 0, height: 0 }}
        >
          {cardData.map((c, i) => {
            const CardComp = CARD_COMPONENTS[i];
            const project = PROJECTS[i];
            return (
              <motion.div
                key={project.id}
                className="absolute"
                style={{
                  x: c.x,
                  y: c.y,
                  rotate: c.r,
                  scale: c.s,
                  width: c.w,
                  height: c.h,
                  translateX: "-50%",
                  translateY: "-50%",
                  zIndex: c.z,
                  willChange: "transform",
                }}
              >
                {/* Drop shadow ring */}
                <div className="absolute inset-0 rounded-2xl"
                  style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.20), 0 6px 20px rgba(0,0,0,0.12)" }}
                />

                <CardComp/>

                {/* Project label — fades in when card reaches grid */}
                <motion.div
                  className="absolute left-0 right-0 pointer-events-auto"
                  style={{
                    top: "calc(100% + 11px)",
                    opacity: c.lo,
                    y: c.ly,
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-zinc-900" style={{ fontSize: "clamp(0.85rem, 1.2vw, 1rem)" }}>
                        {project.title}
                      </p>
                      <p className="text-zinc-500 mt-0.5" style={{ fontSize: "clamp(0.75rem, 0.95vw, 0.875rem)" }}>
                        {project.category}
                      </p>
                    </div>
                    <button className="flex items-center gap-1 text-zinc-600 font-medium shrink-0 hover:text-zinc-900 transition-colors mt-0.5"
                            style={{ fontSize: "clamp(0.75rem, 0.95vw, 0.875rem)" }}>
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                        <path d="M1.5 11.5L11.5 1.5M11.5 1.5H4.5M11.5 1.5V8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      View Project
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* ═══════════════════════════════════════════
            SOCIAL PROOF BAR
        ═══════════════════════════════════════════ */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 z-40 border-t border-zinc-200/60 bg-white/55 backdrop-blur-md"
          style={{ opacity: barOpacity }}
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 py-4" style={{ paddingLeft: pl, paddingRight: pl }}>
            {/* Avatar stack + stars */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["🧑‍💻","👩‍🎨","👨‍💼","👩‍💻","🧑‍🎨"].map((e,i)=>(
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white/90 bg-zinc-200 flex items-center justify-center text-sm shadow-sm">{e}</div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5">{[0,1,2,3,4].map(i=><span key={i} className="text-amber-400 text-sm">★</span>)}</div>
                <p className="text-[11px] text-zinc-500 font-medium">99+ Happy clients</p>
              </div>
            </div>
            {/* Brands */}
            {["⟳ Luminary","↗ 45 Degrees°","▪ Codecraft_","◈ Frame"].map(b=>(
              <span key={b} className="text-zinc-400 text-sm font-semibold hidden sm:block">{b}</span>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
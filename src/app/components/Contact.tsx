import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Download, Copy, Check, ArrowRight, ExternalLink } from 'lucide-react';

/* ── Live clock ──────────────────────────────────────────────────── */
function useClock() {
  const [t, setT] = useState({ hm: '', ap: '', full: '' });
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const h = d.getHours();
      const m = d.getMinutes().toString().padStart(2, '0');
      const s = d.getSeconds().toString().padStart(2, '0');
      const ap = h >= 12 ? 'pm' : 'am';
      const h12 = (h % 12 || 12).toString();
      setT({ hm: `${h12}:${m}`, ap, full: `${h12}:${m}:${s}` });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/* ── Interactive Earth Globe ─────────────────────────────────────── */
// Udaipur, Rajasthan, India: 24.5854°N, 73.7125°E
const MARKER_LAT = 24.5854 * (Math.PI / 180);
const MARKER_LON = 73.7125 * (Math.PI / 180);

// Simplified polygon outlines of world continents for canvas landmass generation
const CONTINENTS = [
  // North America
  [
    [-168, 65], [-120, 70], [-80, 70], [-70, 70], [-40, 75], [-60, 50],
    [-50, 45], [-64, 45], [-80, 25], [-80, 9], [-95, 16], [-100, 20],
    [-110, 23], [-115, 33], [-125, 48], [-140, 60], [-168, 65]
  ],
  // South America
  [
    [-80, 9], [-70, 10], [-60, 5], [-35, -5], [-40, -20], [-60, -40],
    [-65, -50], [-75, -55], [-70, -40], [-75, -20], [-80, -5], [-80, 9]
  ],
  // Africa
  [
    [-17, 15], [-5, 35], [10, 37], [32, 31], [34, 30], [51, 11],
    [40, -20], [25, -34], [18, -34], [10, 5], [9, 0], [-17, 15]
  ],
  // Eurasia (Europe + Asia)
  [
    [-9, 36], [-1, 45], [5, 60], [20, 70], [40, 70], [80, 70],
    [120, 70], [160, 70], [170, 65], [160, 55], [140, 35], [125, 35],
    [115, 22], [105, 15], [100, 10], [90, 22], [78, 8], [68, 22],
    [55, 25], [45, 15], [35, 30], [32, 31], [25, 36], [-9, 36]
  ],
  // Australia
  [
    [113, -22], [130, -12], [142, -10], [150, -34], [138, -35],
    [115, -32], [113, -22]
  ],
  // Greenland
  [
    [-55, 60], [-40, 60], [-25, 70], [-30, 80], [-60, 80], [-55, 60]
  ]
];

function isPointInPolygon(point: [number, number], polygon: number[][]) {
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0], yi = polygon[i][1];
    const xj = polygon[j][0], yj = polygon[j][1];
    const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lon: number, lat: number) {
  return CONTINENTS.some(poly => isPointInPolygon([lon, lat], poly));
}

// Generate coordinate grid of dots on land
const LAND_POINTS: Array<{ lat: number; lon: number }> = [];
for (let lat = -80; lat <= 80; lat += 3.0) {
  for (let lon = -180; lon <= 180; lon += 3.0) {
    if (isLand(lon, lat)) {
      LAND_POINTS.push({
        lat: lat * Math.PI / 180,
        lon: lon * Math.PI / 180
      });
    }
  }
}

function EarthGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ rotation: 0, dragging: false, lastX: 0, velocity: 0.006, raf: 0 });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const L = 340;
    canvas.width = L * DPR;
    canvas.height = L * DPR;
    canvas.style.width = `${L}px`;
    canvas.style.height = `${L}px`;
    ctx.scale(DPR, DPR);

    const CX = L / 2, CY = L / 2, R = L * 0.42;
    const STEPS = 90;

    const project = (lat: number, lon: number) => {
      const adjusted = lon + state.current.rotation;
      const x = Math.cos(lat) * Math.cos(adjusted);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.sin(adjusted);
      return { sx: CX + x * R, sy: CY - y * R, z };
    };

    const drawGridLine = (points: Array<{ sx: number; sy: number; z: number }>) => {
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i], b = points[i + 1];
        const zAvg = (a.z + b.z) / 2;
        const alpha = zAvg > 0
          ? 0.03 + 0.15 * Math.pow(zAvg, 0.7)
          : 0.01;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    let pulse = 0;

    const draw = () => {
      ctx.clearRect(0, 0, L, L);
      pulse += 0.06;

      // Outer atmosphere glow
      const atmo = ctx.createRadialGradient(CX, CY, R * 0.88, CX, CY, R * 1.25);
      atmo.addColorStop(0, 'rgba(56,189,248,0.12)');
      atmo.addColorStop(0.55, 'rgba(99,102,241,0.05)');
      atmo.addColorStop(1, 'transparent');
      ctx.fillStyle = atmo;
      ctx.beginPath();
      ctx.arc(CX, CY, R * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Ocean base
      const ocean = ctx.createRadialGradient(CX - R * 0.28, CY - R * 0.28, R * 0.05, CX, CY, R);
      ocean.addColorStop(0, '#0a1a30');
      ocean.addColorStop(0.45, '#05101a');
      ocean.addColorStop(1, '#02070f');
      ctx.fillStyle = ocean;
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.fill();

      // Grid — longitude lines (subtle background)
      ctx.strokeStyle = 'rgba(56,189,248,0.4)';
      ctx.lineWidth = 0.5;
      for (let lonDeg = 0; lonDeg < 360; lonDeg += 20) {
        const lon = (lonDeg * Math.PI) / 180;
        const pts = [];
        for (let i = 0; i <= STEPS; i++) {
          const lat = -Math.PI / 2 + (Math.PI * i) / STEPS;
          pts.push(project(lat, lon));
        }
        drawGridLine(pts);
      }

      // Grid — latitude lines (subtle background)
      for (let latDeg = -80; latDeg <= 80; latDeg += 20) {
        const lat = (latDeg * Math.PI) / 180;
        const isEquator = latDeg === 0;
        ctx.strokeStyle = isEquator ? 'rgba(56,189,248,0.5)' : 'rgba(56,189,248,0.3)';
        ctx.lineWidth = isEquator ? 0.8 : 0.4;
        const pts = [];
        for (let i = 0; i <= STEPS; i++) {
          const lon = (Math.PI * 2 * i) / STEPS;
          pts.push(project(lat, lon));
        }
        drawGridLine(pts);
      }

      // Draw continent land points
      LAND_POINTS.forEach(pt => {
        const m = project(pt.lat, pt.lon);
        if (m.z > 0) {
          const alpha = 0.15 + 0.85 * Math.pow(m.z, 0.8);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.85})`;
          ctx.beginPath();
          ctx.arc(m.sx, m.sy, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Location marker — Rajasthan, India
      const m = project(MARKER_LAT, MARKER_LON);
      if (m.z > 0) {
        const pulseFactor = 0.5 + 0.5 * Math.sin(pulse);

        // Outer ring pulse
        ctx.globalAlpha = 0.15 + 0.15 * pulseFactor;
        ctx.fillStyle = '#ff2828';
        ctx.beginPath();
        ctx.arc(m.sx, m.sy, 12 + 6 * pulseFactor, 0, Math.PI * 2);
        ctx.fill();

        // Mid ring
        ctx.globalAlpha = 0.35 + 0.2 * pulseFactor;
        ctx.beginPath();
        ctx.arc(m.sx, m.sy, 7, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ff2828';
        ctx.shadowColor = '#ff2828';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(m.sx, m.sy, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label — "UDAIPUR" above marker
        if (m.sy - 24 > 10) {
          ctx.globalAlpha = 0.7 + 0.3 * pulseFactor;
          ctx.fillStyle = '#ff2828';
          ctx.font = `bold 8px "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.fillText('UDAIPUR', m.sx, m.sy - 14);
          ctx.font = `7px "JetBrains Mono", monospace`;
          ctx.fillStyle = 'rgba(255,255,255,0.5)';
          ctx.fillText('24.6°N 73.7°E', m.sx, m.sy - 5);
        }
        ctx.globalAlpha = 1;
        ctx.textAlign = 'left';
      }

      // Rim shadow (edge darkening)
      const rim = ctx.createRadialGradient(CX, CY, R * 0.72, CX, CY, R);
      rim.addColorStop(0, 'transparent');
      rim.addColorStop(0.82, 'transparent');
      rim.addColorStop(1, 'rgba(0,0,0,0.75)');
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.fill();

      // Specular highlight (top-left sheen)
      const spec = ctx.createRadialGradient(CX - R * 0.32, CY - R * 0.32, 0, CX - R * 0.12, CY - R * 0.12, R * 0.55);
      spec.addColorStop(0, 'rgba(255,255,255,0.08)');
      spec.addColorStop(1, 'transparent');
      ctx.fillStyle = spec;
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.fill();
    };

    const animate = () => {
      const s = state.current;
      if (!s.dragging) {
        s.velocity = s.velocity * 0.97 + 0.004 * 0.03; // decay toward auto-speed
        s.rotation += s.velocity;
      }
      draw();
      s.raf = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(state.current.raf);
  }, []);

  const grab = (clientX: number) => {
    state.current.dragging = true;
    state.current.lastX = clientX;
    state.current.velocity = 0;
    setDragging(true);
  };
  const move = (clientX: number) => {
    if (!state.current.dragging) return;
    const dx = clientX - state.current.lastX;
    const delta = dx * 0.009;
    state.current.rotation += delta;
    state.current.velocity = delta;
    state.current.lastX = clientX;
  };
  const release = () => {
    state.current.dragging = false;
    setDragging(false);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        {/* Outer glow rings */}
        <div className="absolute inset-0 rounded-full pointer-events-none"
          style={{ boxShadow: '0 0 60px rgba(56,189,248,0.12), 0 0 120px rgba(56,189,248,0.06)' }} />
        <canvas
          ref={canvasRef}
          onMouseDown={e => grab(e.clientX)}
          onMouseMove={e => move(e.clientX)}
          onMouseUp={release}
          onMouseLeave={release}
          onTouchStart={e => grab(e.touches[0].clientX)}
          onTouchMove={e => { e.preventDefault(); move(e.touches[0].clientX); }}
          onTouchEnd={release}
          style={{ cursor: dragging ? 'grabbing' : 'grab', borderRadius: '50%', touchAction: 'none', display: 'block', maxWidth: '100%', height: 'auto' }}
        />
      </div>

      {/* Drag hint */}
      <motion.div
        className="flex items-center gap-3"
        animate={{ opacity: dragging ? 0.3 : 0.7 }}
        transition={{ duration: 0.3 }}
      >
        <div className="h-px w-8" style={{ background: 'rgba(56,189,248,0.3)' }} />
        <span className="text-[9px] tracking-[0.25em]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(56,189,248,0.6)' }}>
          DRAG TO ROTATE
        </span>
        <div className="h-px w-8" style={{ background: 'rgba(56,189,248,0.3)' }} />
      </motion.div>

      {/* Coordinates badge */}
      <div className="flex items-center gap-2 px-3 py-1.5" style={{ background: 'rgba(255,40,40,0.06)', border: '1px solid rgba(255,40,40,0.18)' }}>
        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#ff2828' }} />
        <span className="text-[9px] tracking-[0.2em]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,40,40,0.8)' }}>
          UDAIPUR · INDIA
        </span>
      </div>
    </div>
  );
}

/* ── Pager Device ────────────────────────────────────────────────── */
function PagerDevice() {
  const clock = useClock();
  const [emailCopied, setEmailCopied] = useState(false);
  const EMAIL = 'klpshplwl455@gmail.com';
  const copyEmail = () => { navigator.clipboard.writeText(EMAIL); setEmailCopied(true); setTimeout(() => setEmailCopied(false), 2500); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
    >
      <div style={{
        background: 'linear-gradient(170deg,#1e1e22 0%,#141418 55%,#0e0e12 100%)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 24,
        padding: 18,
        boxShadow: '0 40px 80px rgba(0,0,0,0.9),inset 0 1px 0 rgba(255,255,255,0.07)',
        position: 'relative',
      }}>
        {/* Screws */}
        {[{ top: 9, left: 9 }, { top: 9, right: 9 }, { bottom: 9, left: 9 }, { bottom: 9, right: 9 }].map((pos, i) => (
          <div key={i} style={{ position: 'absolute', width: 5, height: 5, borderRadius: '50%', background: '#0a0a0e', border: '1px solid rgba(255,255,255,0.06)', ...pos }} />
        ))}

        {/* Brand bar */}
        <div className="flex items-center gap-2 mb-3 px-1">
          <div className="flex items-end gap-0.5">
            {[3, 5, 7, 9].map((h, i) => <span key={i} style={{ display: 'block', width: 2.5, height: h, borderRadius: 1, background: i < 3 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)' }} />)}
          </div>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em' }}>2G</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'rgba(255,255,255,0.16)', marginLeft: 'auto', letterSpacing: '0.08em' }}>KP COMMUNICATIONS</span>
        </div>

        {/* Green LCD */}
        <div style={{
          background: 'linear-gradient(145deg,#3dcd6e 0%,#28b558 40%,#22a04e 100%)',
          borderRadius: 12, padding: '14px 16px', marginBottom: 14, position: 'relative', overflow: 'hidden',
          boxShadow: 'inset 0 3px 10px rgba(0,0,0,0.28),0 0 30px rgba(74,222,128,0.15)',
        }}>
          {/* Scanlines */}
          <div style={{ position: 'absolute', inset: 0, borderRadius: 12, pointerEvents: 'none', background: 'repeating-linear-gradient(0deg,rgba(0,0,0,0.07) 0px,rgba(0,0,0,0.07) 1px,transparent 1px,transparent 3px)' }} />
          {/* Glare */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '38%', borderRadius: '12px 12px 0 0', background: 'linear-gradient(to bottom,rgba(255,255,255,0.11),transparent)', pointerEvents: 'none' }} />

          <div className="flex items-center justify-between mb-2 relative">
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 700, color: '#052e16' }}>2G</span>
            <div className="flex items-center gap-1">
              {[1, 1, 1, 0.28].map((o, i) => <span key={i} style={{ display: 'block', width: 3, height: 6 + i * 2, borderRadius: 1, background: `rgba(5,46,22,${o})` }} />)}
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 700, color: '#052e16', marginLeft: 4 }}>{clock.hm} <span style={{ fontSize: 8 }}>{clock.ap}</span></span>
            </div>
          </div>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'rgba(5,46,22,0.6)', marginBottom: 4, position: 'relative' }}>Contact me via email</p>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700, color: '#052e16', lineHeight: 1.35, position: 'relative', wordBreak: 'break-all' }}>{EMAIL}</p>
          <div className="flex items-center gap-2 mt-2 relative">
            <motion.span style={{ display: 'block', width: 5, height: 5, borderRadius: '50%', background: '#052e16', opacity: 0.5 }} animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.4, repeat: Infinity }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'rgba(5,46,22,0.5)' }}>1 new message</span>
          </div>
        </div>

        {/* Available badge */}
        <div className="flex items-center gap-2 px-2.5 py-2 mb-3" style={{ background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.16)', borderRadius: 6 }}>
          <motion.span style={{ display: 'block', width: 5, height: 5, borderRadius: '50%', background: '#4ade80', flexShrink: 0 }} animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#4ade80', letterSpacing: '0.12em' }}>AVAILABLE FOR WORK</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'rgba(255,255,255,0.18)', marginLeft: 'auto' }}>{clock.full}</span>
        </div>

        {/* Social pill buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-2.5">
          <div className="flex flex-col gap-1 mr-1">{[0, 1, 2].map(i => <span key={i} style={{ display: 'block', width: 14, height: 1.5, background: 'rgba(255,255,255,0.12)', borderRadius: 1 }} />)}</div>
          {[
            { label: 'GitHub', href: 'https://github.com/Kalpeshcoder18', Icon: Github },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/kalpeshpaliwal', Icon: Linkedin },
          ].map(({ label, href, Icon }) => (
            <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 flex-1 justify-center"
              style={{ background: '#1a1a1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.6)' }}
              whileHover={{ background: '#222228', color: '#fff', scale: 1.03 }} whileTap={{ scale: 0.96 }}>
              <Icon className="w-3 h-3" />{label}
            </motion.a>
          ))}
          <motion.a href="mailto:klpshplwl455@gmail.com"
            className="flex items-center gap-1 px-4 py-2"
            style={{ background: '#ff2828', borderRadius: 100, fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, color: '#fff', boxShadow: '0 0 16px rgba(255,40,40,0.28)', whiteSpace: 'nowrap' }}
            whileHover={{ background: '#e81f1f', scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            Contact Me
          </motion.a>
        </div>

        {/* Copy + Resume */}
        <div className="flex flex-wrap gap-2">
          <motion.button onClick={copyEmail}
            className="flex items-center gap-1.5 px-3 py-2 flex-1 justify-center"
            style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${emailCopied ? 'rgba(74,222,128,0.35)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 100, fontFamily: 'JetBrains Mono, monospace', fontSize: 9, letterSpacing: '0.12em', color: emailCopied ? '#4ade80' : 'rgba(255,255,255,0.3)' }}
            whileHover={{ background: 'rgba(255,255,255,0.06)', scale: 1.02 }} whileTap={{ scale: 0.96 }}>
            <AnimatePresence mode="wait">
              {emailCopied
                ? <motion.span key="c" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check className="w-3 h-3" /></motion.span>
                : <motion.span key="x" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Copy className="w-3 h-3" /></motion.span>}
            </AnimatePresence>
            {emailCopied ? 'COPIED!' : 'COPY EMAIL'}
          </motion.button>
          <motion.a href="/resume-kalpesh-paliwal.pdf" download
            className="flex items-center gap-1.5 px-3 py-2 flex-1 justify-center"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100, fontFamily: 'JetBrains Mono, monospace', fontSize: 9, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)' }}
            whileHover={{ background: 'rgba(255,255,255,0.06)', color: '#fff', scale: 1.02 }} whileTap={{ scale: 0.96 }}>
            <Download className="w-3 h-3" />RÉSUMÉ
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Contact Form ────────────────────────────────────────────────── */
function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`mailto:klpshplwl455@gmail.com?subject=${encodeURIComponent(`Portfolio: ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const F: React.CSSProperties = {
    fontFamily: 'JetBrains Mono, monospace',
    background: 'rgba(255,255,255,0.025)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: '#ffffff',
    fontSize: '12px',
    outline: 'none',
    width: '100%',
    padding: '11px 14px',
    transition: 'border-color 0.2s',
  };
  const L: React.CSSProperties = { fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.28)', display: 'block', marginBottom: 6 };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div key="ok" className="flex flex-col gap-3 py-8" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div style={{ width: 40, height: 40, background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check className="w-5 h-5" style={{ color: '#4ade80' }} />
            </div>
            <h3 style={{ fontFamily: 'Anton, sans-serif', fontSize: 24, color: '#fff', letterSpacing: '0.04em' }}>MESSAGE SENT</h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.4)', lineHeight: 1.7 }}>
              Email client opened. Or reach me at <span style={{ color: '#fff' }}>klpshplwl455@gmail.com</span>
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} className="flex flex-col gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div>
              <label style={L}>YOUR NAME</label>
              <input type="text" required placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} style={F}
                onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.22)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
            </div>
            <div>
              <label style={L}>EMAIL ADDRESS</label>
              <input type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} style={F}
                onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.22)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
            </div>
            <div>
              <label style={L}>MESSAGE</label>
              <textarea required placeholder="Hey Kalpesh, I'd love to collaborate on..." value={message} onChange={e => setMessage(e.target.value)} rows={4}
                style={{ ...F, resize: 'none' }}
                onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.22)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
            </div>
            <motion.button type="submit"
              className="flex items-center justify-center gap-2 py-3.5 font-semibold tracking-widest text-xs w-full"
              style={{ fontFamily: 'Inter, sans-serif', background: '#ff2828', color: '#fff', border: 'none', cursor: 'pointer', letterSpacing: '0.14em' }}
              whileHover={{ background: '#e81f1f' }} whileTap={{ scale: 0.98 }}>
              SEND MESSAGE <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── Section ─────────────────────────────────────────────────────── */
export function Contact() {
  return (
    <section id="contact" className="bg-black border-t px-4 md:px-12 py-20" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>

      {/* Section label */}
      <motion.div className="flex items-center gap-4 mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <span className="text-white/25 text-[10px] tracking-[0.25em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>04 — CONTACT</span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
      </motion.div>

      {/* Full-width headline */}
      <motion.div className="mb-14" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="leading-[0.88] uppercase" style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(44px, 6vw, 96px)' }}>
            <span style={{ color: '#ffffff' }}>LET'S </span>
            <span style={{ color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.18)' }}>BUILD </span>
            <span style={{ color: '#ff2828' }}>TOGETHER →</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs shrink-0" style={{ fontFamily: 'Inter, sans-serif', color: 'rgba(255,255,255,0.35)' }}>
            Available for internships, freelance,<br />and meaningful collaborations.
          </p>
        </div>
      </motion.div>

      {/* 3-column layout: Form | Globe | Pager */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-start">

        {/* Column 1 — Contact Form */}
        <div>
          <p className="text-[9px] tracking-[0.22em] mb-5" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.22)' }}>
            — SEND A MESSAGE
          </p>
          <ContactForm />
        </div>

        {/* Column 2 — Earth Globe (centerpiece) */}
        <div className="flex flex-col items-center justify-start md:pt-6">
          <p className="text-[9px] tracking-[0.22em] mb-5 self-start" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.22)' }}>
            — FIND ME HERE
          </p>
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <EarthGlobe />
          </motion.div>
        </div>

        {/* Column 3 — Pager Device */}
        <div>
          <p className="text-[9px] tracking-[0.22em] mb-5" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.22)' }}>
            — QUICK CONNECT
          </p>
          <PagerDevice />
        </div>
      </div>
    </section>
  );
}

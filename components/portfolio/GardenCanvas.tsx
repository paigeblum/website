"use client";

import { useEffect, useRef, useState } from "react";
import type p5 from "p5";
import { gardenEvents } from "./gardenData";

// "Garden": one bloom per U.S. billion-dollar weather or climate disaster, in the order they happened.
// Finished blooms are painted onto a buffer once, so each frame only animates the ones still growing.
// Curved shapes use the raw canvas context so they don't depend on p5's shape API (which changed in p5 2.0).

const COLORS = ["#e0ac4c", "#5a97ee", "#c8ecff", "#a986ee", "#46cbbd", "#ff7246", "#eef2f8"];
const DURATION = 48; // seconds for the whole record
const GROW = 1.6; // seconds for one flower to grow and open

type Bloom = {
  name: string;
  year: number;
  type: number;
  deaths: number;
  size: number; // 0..1 from cost
  nx: number; // horizontal position, 0..1
  nh: number; // stem height, 0..1
  bend: number;
  rot: number;
  at: number; // seconds into the piece when it starts growing
};

function makeBlooms(): Bloom[] {
  let seed = 11;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const toDay = (n: number) => Date.UTC(Math.floor(n / 1e4), (Math.floor(n / 100) % 100) - 1, n % 100) / 864e5;
  const rows = [...gardenEvents].sort((a, b) => a[2] - b[2]);
  const d0 = toDay(rows[0][2]) - 40;
  const d1 = toDay(rows[rows.length - 1][2]) + 60;
  return rows.map(([name, type, begin, cost, deaths]) => {
    const size = Math.max(0, Math.min(1, (Math.log10(cost) - 3) / (Math.log10(80000) - 3)));
    return {
      name: name.replace(/\s*\([^)]*\)\s*$/, ""),
      year: Math.floor(begin / 1e4),
      type,
      deaths,
      size,
      nx: 0.03 + 0.94 * rnd(),
      nh: 0.12 + 0.6 * Math.pow(size, 0.9) + 0.18 * rnd(),
      bend: (rnd() - 0.5) * 0.12,
      rot: rnd() * Math.PI * 2,
      at: ((toDay(begin) - d0) / (d1 - d0)) * DURATION,
    };
  });
}

export default function GardenCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const whisperRef = useRef<HTMLDivElement>(null);
  const sketchRef = useRef<p5 | null>(null);
  const controls = useRef({ playing: true, restart: () => {} });
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || sketchRef.current) return;
    let cancelled = false;
    const blooms = makeBlooms();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("p5").then((p5Module) => {
      if (cancelled) return;
      const P5 = p5Module.default;
      const sketch = (p: p5) => {
        let W = 0;
        let H = 0;
        let clock = 0;
        let done = 0;
        let buf: CanvasRenderingContext2D | null = null;
        let bufCanvas: HTMLCanvasElement | null = null;
        let dpr = 1;

        const measure = () => {
          W = container.offsetWidth || 800;
          H = container.offsetHeight || Math.floor(W * 0.625);
        };
        const pos = (b: Bloom) => {
          const small = Math.min(W, H) < 520;
          const bx = b.nx * W;
          const len = b.nh * (H - 24);
          return { bx, tx: bx + b.bend * len, ty: H - len, r: (small ? 5 : 7) + b.size * (small ? 16 : 30) };
        };
        const rgba = (hex: string, a: number) => {
          const n = parseInt(hex.slice(1), 16);
          return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
        };

        const stem = (ctx: CanvasRenderingContext2D, b: Bloom, k: number) => {
          const { bx, tx, ty } = pos(b);
          const ex = bx + (tx - bx) * k;
          const ey = H - (H - ty) * k;
          ctx.beginPath();
          ctx.moveTo(bx, H);
          ctx.bezierCurveTo(bx, H - (H - ey) * 0.45, ex - (ex - bx) * 0.35, ey + (H - ey) * 0.2, ex, ey);
          ctx.strokeStyle = "rgba(140,190,160,0.27)";
          ctx.lineWidth = 1;
          ctx.stroke();
        };

        const bloom = (ctx: CanvasRenderingContext2D, b: Bloom, k: number) => {
          const { tx, ty, r } = pos(b);
          const R = r * k;
          const col = COLORS[b.type];
          ctx.save();
          ctx.translate(tx, ty);
          ctx.rotate(b.rot);
          ctx.shadowColor = col;
          ctx.shadowBlur = R * 0.9;
          ctx.lineCap = "round";
          for (let layer = 0; layer < 3; layer++) {
            // translucent washes, like layered paint
            const rr = R * (1 - layer * 0.22);
            const c = rgba(col, (70 + layer * 40) / 255);
            ctx.fillStyle = c;
            ctx.strokeStyle = c;
            if (b.type === 2 || b.type === 6) {
              // crystalline: freeze, winter storm
              ctx.lineWidth = Math.max(0.8, rr * 0.07);
              for (let i = 0; i < 6; i++) {
                ctx.save();
                ctx.rotate((i * Math.PI) / 3);
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(0, -rr);
                ctx.moveTo(0, -rr * 0.55);
                ctx.lineTo(-rr * 0.22, -rr * 0.75);
                ctx.moveTo(0, -rr * 0.55);
                ctx.lineTo(rr * 0.22, -rr * 0.75);
                ctx.stroke();
                ctx.restore();
              }
            } else if (b.type === 4) {
              // tropical cyclone: spiral arms
              ctx.lineWidth = Math.max(1, rr * 0.14);
              for (let i = 0; i < 4; i++) {
                ctx.save();
                ctx.rotate((i * Math.PI) / 2);
                ctx.beginPath();
                for (let a = 0; a <= 1.001; a += 0.08) {
                  const x = Math.cos(a * 2.4) * a * rr;
                  const y = Math.sin(a * 2.4) * a * rr;
                  if (a === 0) ctx.moveTo(x, y);
                  else ctx.lineTo(x, y);
                }
                ctx.stroke();
                ctx.restore();
              }
            } else if (b.type === 5) {
              // wildfire: flame petals
              for (let i = 0; i < 7; i++) {
                ctx.save();
                ctx.rotate((i * Math.PI * 2) / 7);
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.bezierCurveTo(-rr * 0.45, -rr * 0.35, -rr * 0.12, -rr * 0.75, 0, -rr);
                ctx.bezierCurveTo(rr * 0.12, -rr * 0.75, rr * 0.45, -rr * 0.35, 0, 0);
                ctx.fill();
                ctx.restore();
              }
            } else {
              // drought, flood, severe storm: oval petals of different counts and widths
              const n = [9, 5, 0, 13][b.type];
              const w = [0.22, 0.8, 0, 0.24][b.type];
              const h = b.type === 1 ? 0.95 : 1;
              for (let i = 0; i < n; i++) {
                ctx.save();
                ctx.rotate((i * Math.PI * 2) / n);
                ctx.beginPath();
                ctx.ellipse(0, -rr * 0.52, (rr * w) / 2, (rr * h) / 2, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              }
            }
          }
          if (b.deaths > 0 && k > 0.7) {
            ctx.shadowColor = "#ff2f46";
            ctx.shadowBlur = 6;
            ctx.fillStyle = "rgba(200,26,46,0.9)";
            ctx.beginPath();
            ctx.arc(0, 0, Math.min(R * 0.2, 1 + Math.sqrt(b.deaths) * 0.14), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        };

        const rebuild = () => {
          // repaint finished flowers, e.g. after a resize
          bufCanvas = document.createElement("canvas");
          bufCanvas.width = Math.round(W * dpr);
          bufCanvas.height = Math.round(H * dpr);
          buf = bufCanvas.getContext("2d");
          if (!buf) return;
          buf.scale(dpr, dpr);
          for (let i = 0; i < done; i++) {
            stem(buf, blooms[i], 1);
            bloom(buf, blooms[i], 1);
          }
        };

        controls.current.restart = () => {
          clock = 0;
          done = 0;
          rebuild();
        };

        p.setup = () => {
          measure();
          dpr = Math.min(2, window.devicePixelRatio || 1);
          p.pixelDensity(dpr);
          p.createCanvas(W, H);
          if (reduce) {
            done = blooms.length;
            clock = DURATION + GROW;
          }
          rebuild();
        };

        p.windowResized = () => {
          measure();
          p.resizeCanvas(W, H);
          rebuild();
        };

        p.draw = () => {
          if (controls.current.playing) clock += Math.min(0.05, p.deltaTime / 1000);
          const ctx = p.drawingContext as CanvasRenderingContext2D;
          ctx.save();
          const sky = ctx.createLinearGradient(0, 0, 0, H);
          sky.addColorStop(0, "#05070c");
          sky.addColorStop(1, "#0d1424");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, W, H);
          // settle finished blooms into the painted layer
          while (done < blooms.length && clock >= blooms[done].at + GROW) {
            if (buf) {
              stem(buf, blooms[done], 1);
              bloom(buf, blooms[done], 1);
            }
            done++;
          }
          if (bufCanvas) ctx.drawImage(bufCanvas, 0, 0, W, H);
          for (let i = done; i < blooms.length && blooms[i].at <= clock; i++) {
            const k = (clock - blooms[i].at) / GROW;
            const ks = Math.min(1, k / 0.55);
            const kb = Math.max(0, (k - 0.45) / 0.55);
            stem(ctx, blooms[i], 1 - Math.pow(1 - ks, 3));
            if (kb > 0) bloom(ctx, blooms[i], 1 - Math.pow(1 - kb, 3));
          }
          ctx.restore();

          // hover: name the newest open bloom under the cursor
          const wh = whisperRef.current;
          if (!wh) return;
          const mx = p.mouseX;
          const my = p.mouseY;
          let hit: Bloom | null = null;
          if (mx >= 0 && my >= 0 && mx <= W && my <= H) {
            for (let i = done - 1; i >= 0; i--) {
              const q = pos(blooms[i]);
              if (Math.hypot(mx - q.tx, my - q.ty) < Math.max(9, q.r * 0.8)) {
                hit = blooms[i];
                break;
              }
            }
          }
          if (hit) {
            const q = pos(hit);
            wh.textContent = `${hit.name}, ${hit.year}`;
            wh.style.left = `${Math.min(W - wh.offsetWidth - 8, Math.max(8, q.tx - wh.offsetWidth / 2))}px`;
            wh.style.top = `${Math.max(6, q.ty - q.r - 28)}px`;
            wh.style.opacity = "1";
          } else {
            wh.style.opacity = "0";
          }
        };
      };
      sketchRef.current = new P5(sketch, container);
    });

    return () => {
      cancelled = true;
      sketchRef.current?.remove();
      sketchRef.current = null;
    };
  }, []);

  const toggle = () => {
    controls.current.playing = !controls.current.playing;
    setIsPlaying(controls.current.playing);
  };

  const restart = () => {
    controls.current.restart();
    controls.current.playing = true;
    setIsPlaying(true);
  };

  return (
    <div>
      <div className="relative">
        <div
          ref={containerRef}
          className="w-full overflow-hidden rounded-2xl bg-[#06080e]"
          style={{ aspectRatio: "16 / 10", cursor: "crosshair" }}
        />
        <div
          ref={whisperRef}
          className="pointer-events-none absolute whitespace-nowrap text-sm italic"
          style={{ opacity: 0, transition: "opacity .2s", color: "rgba(233,228,220,.9)", textShadow: "0 0 8px #000" }}
        />
      </div>
      <div className="flex gap-4 text-sm" style={{ marginTop: "0.75rem" }}>
        <button onClick={toggle} className="text-[#f72585] hover:underline font-medium">
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button onClick={restart} className="text-gray-900 hover:underline font-medium">
          Restart
        </button>
      </div>
    </div>
  );
}

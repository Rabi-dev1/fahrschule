"use client";

import { useEffect, useRef } from "react";

/**
 * Bewegter Hero-Hintergrund: eine selbst gezeichnete Nachtfahrt (Canvas, keine Fremdlizenz).
 * - Wird `videoSrc` gesetzt (z. B. lizenzfreies Video unter /public/hero.mp4), wird stattdessen das Video gezeigt.
 * - Respektiert „Bewegung reduzieren“ (zeigt dann ein Standbild) und pausiert außerhalb des Sichtbereichs.
 */
export function HeroBackground({ videoSrc, poster }: { videoSrc?: string; poster?: string }) {
  if (videoSrc) {
    return (
      <video
        className="absolute inset-0 size-full object-cover"
        src={videoSrc}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
    );
  }
  return <NightDrive />;
}

type Car = { d: number; lane: number };

function NightDrive() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    let last = performance.now();
    let travel = 0; // zurückgelegte Strecke in „Welt-Einheiten“
    let time = 0;
    // Stadtlichter am Horizont (fest verteilt, leichtes Flimmern)
    const cityLights = Array.from({ length: 70 }, (_, i) => {
      const r = (n: number) => (Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1;
      const a = Math.abs(r(1));
      return {
        x: Math.abs(r(2)),
        y: Math.abs(r(3)) * 16 + 2,
        s: 0.6 + a * 1.4,
        warm: Math.abs(r(4)) > 0.35,
        phase: Math.abs(r(5)) * Math.PI * 2,
      };
    });
    const cars: Car[] = [];
    let nextCar = 2.5;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (dt: number) => {
      const mobile = w < 768;
      const vx = mobile ? w * 0.5 : w * 0.64; // Fluchtpunkt
      const vy = mobile ? h * 0.5 : h * 0.44;
      const ground = h - vy;
      const roadHalf = mobile ? w * 0.95 : w * 0.62; // halbe Straßenbreite am unteren Rand
      const D0 = 1; // Distanz, die dem unteren Bildrand entspricht
      const yAt = (d: number) => vy + ground * (D0 / d);
      const halfAt = (y: number) => ((y - vy) / ground) * roadHalf;

      travel += dt * 3.2;

      // Himmel
      const sky = ctx.createLinearGradient(0, 0, 0, vy);
      sky.addColorStop(0, "#050912");
      sky.addColorStop(1, "#14203a");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, vy + 1);

      // Lichtschein der Stadt am Horizont
      const glow = ctx.createRadialGradient(vx, vy, 0, vx, vy, w * 0.55);
      glow.addColorStop(0, "rgba(120,150,255,0.32)");
      glow.addColorStop(0.35, "rgba(70,95,180,0.12)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Silhouette (Bäume/Hügel) am Horizont
      ctx.fillStyle = "#070c17";
      ctx.beginPath();
      ctx.moveTo(0, vy);
      for (let x = 0; x <= w; x += 24) {
        const n = Math.sin(x * 0.013) * 6 + Math.sin(x * 0.041 + 1.3) * 4 + Math.sin(x * 0.11) * 2;
        ctx.lineTo(x, vy - 10 - Math.abs(n));
      }
      ctx.lineTo(w, vy);
      ctx.closePath();
      ctx.fill();

      // Stadtlichter
      time += dt;
      for (const l of cityLights) {
        const alpha = 0.45 + 0.35 * Math.sin(time * 1.5 + l.phase);
        ctx.fillStyle = l.warm ? `rgba(255,205,140,${alpha})` : `rgba(190,210,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(l.x * w, vy - l.y, l.s, 0, Math.PI * 2);
        ctx.fill();
      }

      // Boden
      ctx.fillStyle = "#060a12";
      ctx.fillRect(0, vy, w, ground);

      // Fahrbahn
      const road = ctx.createLinearGradient(0, vy, 0, h);
      road.addColorStop(0, "#151d2d");
      road.addColorStop(1, "#1f2a3f");
      ctx.fillStyle = road;
      ctx.beginPath();
      ctx.moveTo(vx - 2, vy);
      ctx.lineTo(vx + 2, vy);
      ctx.lineTo(vx + roadHalf, h);
      ctx.lineTo(vx - roadHalf, h);
      ctx.closePath();
      ctx.fill();

      // Scheinwerferkegel des eigenen Autos
      const beam = ctx.createRadialGradient(vx, h * 1.05, 0, vx, h * 1.05, ground * 1.1);
      beam.addColorStop(0, "rgba(255,244,214,0.22)");
      beam.addColorStop(0.6, "rgba(255,244,214,0.05)");
      beam.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = beam;
      ctx.fillRect(0, vy, w, ground);

      // Randlinien
      ctx.strokeStyle = "rgba(235,240,250,0.55)";
      ctx.lineWidth = 2;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx + s * roadHalf * 0.94, h);
        ctx.stroke();
      }

      // Mittellinie (gestrichelt, perspektivisch)
      const spacing = 2.4;
      const dash = 1.1;
      const offset = travel % spacing;
      ctx.fillStyle = "rgba(245,247,252,0.85)";
      for (let d = spacing - offset + 0.35; d < 90; d += spacing) {
        const y1 = yAt(d);
        const y2 = yAt(d + dash);
        if (y1 < vy + 1) break;
        const t1 = halfAt(y1) * 0.012 + 0.4;
        const t2 = halfAt(y2) * 0.012 + 0.2;
        ctx.beginPath();
        ctx.moveTo(vx - t1, y1);
        ctx.lineTo(vx + t1, y1);
        ctx.lineTo(vx + t2, y2);
        ctx.lineTo(vx - t2, y2);
        ctx.closePath();
        ctx.fill();
      }

      // Leitpfosten mit Reflektoren
      const postSpacing = 5;
      const postOff = travel % postSpacing;
      for (let d = postSpacing - postOff + 0.4; d < 70; d += postSpacing) {
        const y = yAt(d);
        const sc = D0 / d;
        for (const s of [-1, 1]) {
          const x = vx + s * halfAt(y) * 1.08;
          const ph = 120 * sc;
          const pw = Math.max(1, 9 * sc);
          ctx.fillStyle = `rgba(200,208,222,${Math.min(0.75, 0.25 + sc)})`;
          ctx.fillRect(x - pw / 2, y - ph, pw, ph);
          ctx.fillStyle = s > 0 ? "rgba(255,170,60,0.95)" : "rgba(255,255,255,0.9)";
          ctx.fillRect(x - pw / 2, y - ph * 0.85, pw, Math.max(1, ph * 0.12));
        }
      }

      // Straßenlaternen (rechts)
      const lampSpacing = 8;
      const lampOff = (travel + 6) % lampSpacing;
      for (let d = lampSpacing - lampOff + 0.6; d < 110; d += lampSpacing) {
        const y = yAt(d);
        const sc = D0 / d;
        const x = vx + halfAt(y) * 1.45;
        const ph = 520 * sc;
        ctx.strokeStyle = `rgba(150,160,180,${Math.min(0.6, 0.15 + sc)})`;
        ctx.lineWidth = Math.max(1, 7 * sc);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y - ph);
        ctx.lineTo(x - 70 * sc, y - ph);
        ctx.stroke();
        const lx = x - 70 * sc;
        const ly = y - ph + 6 * sc;
        const r = Math.max(7, 220 * sc);
        const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r);
        g.addColorStop(0, "rgba(255,230,180,1)");
        g.addColorStop(0.12, "rgba(255,205,130,0.45)");
        g.addColorStop(1, "rgba(255,190,110,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lx, ly, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gegenverkehr (Scheinwerferpaare auf der linken Spur)
      nextCar -= dt;
      if (nextCar <= 0 && !reduce) {
        cars.push({ d: 80, lane: -0.5 });
        nextCar = 4 + Math.random() * 4;
      }
      for (let i = cars.length - 1; i >= 0; i--) {
        const c = cars[i];
        c.d -= dt * 9; // Gegenverkehr kommt schneller näher
        if (c.d < 0.6) {
          cars.splice(i, 1);
          continue;
        }
        const y = yAt(c.d);
        const sc = D0 / c.d;
        const cx = vx + c.lane * halfAt(y);
        const gap = 60 * sc;
        for (const s of [-1, 1]) {
          const hx = cx + (s * gap) / 2;
          const hy = y - 30 * sc;
          const r = Math.max(4, 120 * sc);
          const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, r);
          g.addColorStop(0, "rgba(255,255,255,0.95)");
          g.addColorStop(0.12, "rgba(220,232,255,0.55)");
          g.addColorStop(1, "rgba(200,220,255,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(hx, hy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Vignette
      const vig = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (running) draw(dt);
      raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduce) {
      travel = 1.3;
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting && !document.hidden;
      last = performance.now();
    });
    io.observe(canvas);

    const onVis = () => {
      running = !document.hidden;
      last = performance.now();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden />;
}

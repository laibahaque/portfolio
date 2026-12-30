"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { stepLetters, type Body } from "@/components/home/letterPhysics";
import { HeroWorkspace } from "@/components/home/HeroWorkspace";
import styles from "./HeroLetters.module.css";

const characters = Array.from("LAIBAHAQUE");

function createBodies(width: number, height: number, size: number, fontFamily: string): Body[] {
  const context = document.createElement("canvas").getContext("2d");
  if (context) context.font = `700 ${size}px ${fontFamily}`;
  return characters.map((character, index) => {
    const glyphWidth = context?.measureText(character).width ?? size * 0.65;
    const halfWidth = glyphWidth * 0.45;
    const halfHeight = size * 0.35;
    const inverseMass = size * size / (4 * halfWidth * halfHeight);
    const direction = index % 2 ? 1 : -1;
    return {
      x: width * (0.08 + ((index * 0.173 + 0.21) % 0.84)),
      y: -size * (0.6 + index * 0.48),
      vx: direction * size * (0.25 + (index % 3) * 0.12),
      vy: 0,
      angle: direction * (0.35 + (index % 4) * 0.24),
      spin: direction * (1.3 + (index % 3) * 0.55),
      halfWidth,
      halfHeight,
      inverseMass,
      inverseInertia: 3 * inverseMass / (halfWidth ** 2 + halfHeight ** 2),
    };
  });
}

function shortestRotation(angle: number) {
  return ((angle + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
}

export function HeroLetters({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const glyphs = [...node.querySelectorAll<HTMLElement>("[data-body]")];
    const targets = [...node.querySelectorAll<HTMLElement>("[data-target]")];
    let frame = 0;
    let started = false;
    let width = 0;
    let height = 0;
    let size = 0;
    let bodies: Body[] = [];
    let snapshots: Body[] | null = null;
    let last = 0;
    let elapsed = 0;
    let accumulator = 0;
    let pointer: { x: number; y: number } | null = null;

    function finish() {
      cancelAnimationFrame(frame);
      if (node) node.dataset.phase = "done";
    }

    function render(index: number, x: number, y: number, angle: number, scale = 1, opacity = 1) {
      const glyph = glyphs[index];
      glyph.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${scale})`;
      glyph.style.opacity = String(opacity);
    }

    function tick(time: number) {
      if (!node) return;
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      elapsed += dt;

      if (elapsed < 2.8) {
        accumulator += dt;
        while (accumulator >= 1 / 120) {
          if (pointer) {
            for (const body of bodies) {
              const dx = body.x - pointer.x;
              const dy = body.y - pointer.y;
              const distance = Math.hypot(dx, dy);
              const reach = size * 1.6;
              if (distance > 1 && distance < reach) {
                const force = (1 - distance / reach) * size * 8 / 120;
                body.vx += dx / distance * force;
                body.vy += dy / distance * force;
                body.spin += dx / distance * force / size;
              }
            }
          }
          stepLetters(bodies, 1 / 120, width, height - 16);
          accumulator -= 1 / 120;
        }
        bodies.forEach((body, index) => render(index, body.x, body.y, body.angle));
      } else {
        if (!snapshots) {
          snapshots = bodies.map((body) => ({ ...body }));
          node.dataset.phase = "assemble";
        }
        const progress = Math.min(1, (elapsed - 2.8) / 1.35);
        const ease = progress * progress * (3 - 2 * progress);
        const bounds = node.getBoundingClientRect();
        snapshots.forEach((body, index) => {
          const target = targets[index].getBoundingClientRect();
          const tx = target.left + target.width / 2 - bounds.left;
          const ty = target.top + target.height / 2 - bounds.top;
          const targetSize = parseFloat(window.getComputedStyle(targets[index]).fontSize);
          render(index, body.x + (tx - body.x) * ease, body.y + (ty - body.y) * ease,
            body.angle - shortestRotation(body.angle) * ease, 1 + (targetSize / size - 1) * ease);
        });
        if (progress >= 1) {
          finish();
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    }

    function start() {
      if (!node || started || reduced.matches) return;
      started = true;
      const rect = node.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      size = Math.min(104, Math.max(42, width / 12));
      bodies = createBodies(width, height, size, window.getComputedStyle(node).fontFamily);
      glyphs.forEach((glyph) => { glyph.style.fontSize = `${size}px`; });
      bodies.forEach((body, index) => render(index, body.x, body.y, body.angle));
      node.dataset.phase = "fall";
      frame = requestAnimationFrame(tick);
    }

    function move(event: PointerEvent) {
      if (!node || event.pointerType !== "mouse") return;
      const rect = node.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }
    function leave() { pointer = null; }
    function resize() { if (started) finish(); }
    function preference() { if (reduced.matches) finish(); }

    window.addEventListener("splash:handoff", start);
    window.addEventListener("splash:done", start);
    if (["leaving", "done"].includes(document.documentElement.dataset.splash ?? "")) start();
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", preference);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("splash:handoff", start);
      window.removeEventListener("splash:done", start);
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", preference);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
      delete node.dataset.phase;
    };
  }, []);

  return (
    <div ref={stage} className={`${styles.stage} hero-in`}>
      <div className={styles.identity}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span /> Available for opportunities <i>01 / 09</i></p>
          <h1 className={styles.heading} aria-label="Laiba Haque">
            {["LAIBA", "HAQUE"].map((word) => (
              <span key={word} className={styles.word} aria-hidden="true">
                {Array.from(word).map((character, index) => (
                  <span key={index} data-target={character}>{character}</span>
                ))}
              </span>
            ))}
          </h1>
          <p className={styles.role}>Full Stack Developer <span>·</span> Game Developer</p>
          <div className={styles.intro}>{children}</div>
        </div>
        <HeroWorkspace />
      </div>
      <div className={styles.bodies} aria-hidden="true">
        {characters.map((character, index) => <span key={index} data-body={index}>{character}</span>)}
      </div>
      <div className={styles.floor} />
    </div>
  );
}

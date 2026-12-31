"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

const SITE = "https://www.eostrehospitality.com";

type Box = { x: number; y: number; w: number; h: number };
type Bee = {
  corner: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  speed: number;
  pause: number;
  time: number;
  phase: number;
  size: number;
};

const random = (from: number, to: number) => from + Math.random() * (to - from);

function retarget(bee: Bee, box: Box) {
  bee.tx = box.x + Math.random() * box.w;
  bee.ty = box.y + Math.random() * box.h;
  bee.time = random(1.5, 4);
}

function move(bee: Bee, box: Box, dt: number) {
  bee.phase += dt;
  bee.time -= dt;
  const dx = bee.tx - bee.x;
  const dy = bee.ty - bee.y;
  const distance = Math.hypot(dx, dy) || 1;

  if (bee.pause > 0) {
    // Hover almost in place, then turn towards somewhere new.
    bee.pause -= dt;
    bee.vx *= 1 - Math.min(1, dt * 5);
    bee.vy += Math.sin(bee.phase * 9) * 30 * dt - bee.vy * Math.min(1, dt * 5);
    if (bee.pause <= 0) retarget(bee, box);
  } else {
    const pace = bee.speed * Math.min(1, distance / 30);
    const steer = Math.min(1, dt * 2.5);
    bee.vx +=
      ((dx / distance) * pace - bee.vx) * steer + random(-260, 260) * dt;
    bee.vy +=
      ((dy / distance) * pace - bee.vy) * steer + random(-260, 260) * dt;
    if (distance < 8 || bee.time <= 0) bee.pause = random(0.3, 1.6);
  }

  // Clamping to the corner box keeps every bee clear of the text.
  bee.x = Math.min(box.x + box.w, Math.max(box.x, bee.x + bee.vx * dt));
  bee.y = Math.min(box.y + box.h, Math.max(box.y, bee.y + bee.vy * dt));
}

function oval(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  angle: number,
  fill: string | CanvasGradient,
) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  ctx.fill();
}

function draw(ctx: CanvasRenderingContext2D, bee: Bee) {
  ctx.save();
  ctx.translate(bee.x, bee.y);
  ctx.scale(bee.vx < 0 ? -bee.size : bee.size, bee.size);
  ctx.rotate(Math.max(-0.5, Math.min(0.5, bee.vy / 90)));

  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 13);
  glow.addColorStop(0, "rgba(255, 190, 90, 0.45)");
  glow.addColorStop(1, "rgba(255, 190, 90, 0)");
  oval(ctx, 0, 0, 13, 13, 0, glow);

  const flap = Math.sin(bee.phase * 70) * 0.5;
  oval(ctx, -1.5, -3.5, 1.8, 3.8, -0.7 + flap, "rgba(255, 248, 230, 0.5)");
  oval(ctx, 0.8, -3.8, 1.8, 3.8, 0.2 - flap, "rgba(255, 248, 230, 0.7)");
  oval(ctx, 0, 0, 4, 2.6, 0, "#f2b44a");
  ctx.fillStyle = "#35251c";
  ctx.fillRect(-1.8, -2.3, 1.1, 4.6);
  ctx.fillRect(0.4, -2.5, 1.1, 5);
  oval(ctx, 3.8, -0.2, 1.6, 1.6, 0, "#35251c");
  ctx.restore();
}

export default function Destination() {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = section.current;
    const text = copy.current;
    const layer = canvas.current;
    const ctx = layer?.getContext("2d");
    if (!root || !text || !layer || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let boxes: Box[] = [];
    let bees: Bee[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = false;

    const layout = () => {
      width = root.clientWidth;
      height = root.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      layer.width = width * ratio;
      layer.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const edge = 18; // room for the glow
      const top =
        text.getBoundingClientRect().top - root.getBoundingClientRect().top;
      const w = width * (width < 640 ? 0.36 : 0.24);
      const above = Math.max(0, Math.min(height * 0.28, top - edge * 2));
      const below = Math.max(
        0,
        Math.min(height * 0.28, height - top - text.offsetHeight - edge * 2),
      );
      boxes = [
        { x: edge, y: edge, w, h: above },
        { x: width - edge - w, y: edge, w, h: above },
        { x: edge, y: height - edge - below, w, h: below },
        { x: width - edge - w, y: height - edge - below, w, h: below },
      ];

      bees = Array.from({ length: width < 640 ? 4 : 9 }, (_, i) => {
        const corner = i % 4;
        const box = boxes[corner];
        const bee: Bee = {
          corner,
          x: box.x + Math.random() * box.w,
          y: box.y + Math.random() * box.h,
          vx: 0,
          vy: 0,
          tx: 0,
          ty: 0,
          speed: random(28, 70),
          pause: 0,
          time: 0,
          phase: random(0, 10),
          size: random(0.8, 1.15),
        };
        retarget(bee, box);
        return bee;
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (const bee of bees) {
        move(bee, boxes[bee.corner], dt);
        draw(ctx, bee);
      }
      frame = requestAnimationFrame(tick);
    };

    // Run only while the section is on screen and motion is allowed.
    const sync = () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
      if (visible && !reduced.matches) frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      if (root.clientWidth !== width || root.clientHeight !== height) layout();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    layout();
    resize.observe(root);
    view.observe(root);
    reduced.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section
      ref={section}
      aria-labelledby="destination-title"
      className="relative flex min-h-[40rem] items-center overflow-hidden bg-brown py-28 text-cream lg:min-h-[52rem]"
    >
      <Reveal as="div" className="absolute inset-0">
        <Image
          src={`${SITE}/images/plum/exterior-44.jpg`}
          alt="Mount Abu at night, lights across the hillside"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </Reveal>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full motion-reduce:hidden"
      />
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal as="div" ref={copy} className="relative max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">
            The destination
          </p>
          <h2
            id="destination-title"
            className="mt-2 font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          >
            Mount Abu, after everyone leaves
          </h2>
          <p className="mt-3 max-w-prose">
            The town sits at 1,220 metres in the Aravallis, cool when the desert
            below is not.
          </p>
          <a
            href={`${SITE}/destination`}
            className="inline-block py-3 underline"
          >
            Explore Mount Abu
          </a>
        </Reveal>
      </div>
    </section>
  );
}

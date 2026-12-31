"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import styles from "../app/Hero.module.css";

const SITE = "https://www.eostrehospitality.com";

// How far down the photo the sky ends, as a fraction.
const HORIZON = 0.45;
// [left, top, size], as percentages of the sky.
const STARS = Array.from({ length: 36 }, (_, i) => [
  (i * 37 + 7) % 100,
  (i * 53 + 3) % 62,
  i % 5 === 0 ? 3 : 2,
]);

// Soft cloud shapes as a transparency mask. The noise wraps left to right, so it tiles with no seam.
function cloudMask(seed: number, cells: number, from: number) {
  const width = 512;
  const height = 192;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(width, height);

  const hash = (x: number, y: number) => {
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const smooth = (t: number) => {
    const v = Math.min(1, Math.max(0, t));
    return v * v * (3 - 2 * v);
  };
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  for (let y = 0; y < height; y++) {
    const edge = smooth(y / height / 0.25) * smooth((1 - y / height) / 0.35);
    for (let x = 0; x < width; x++) {
      let value = 0;
      for (let octave = 0; octave < 5; octave++) {
        const columns = cells * 2 ** octave;
        const px = (x / width) * columns;
        const py = (y / height) * columns * 0.8;
        const x0 = Math.floor(px);
        const y0 = Math.floor(py);
        const x1 = (x0 + 1) % columns;
        const tx = smooth(px - x0);
        const ty = smooth(py - y0);
        value +=
          mix(
            mix(hash(x0, y0), hash(x1, y0), tx),
            mix(hash(x0, y0 + 1), hash(x1, y0 + 1), tx),
            ty,
          ) /
          2 ** (octave + 1);
      }
      image.data[(y * width + x) * 4 + 3] =
        255 * edge * smooth((value - from) / 0.24);
    }
  }
  ctx.putImageData(image, 0, 0);
  return `url(${canvas.toDataURL()})`;
}

// Far to near: a shaded layer first gives the clouds depth against a pale sky.
const CLOUDS = [
  {
    seed: 4,
    cells: 5,
    from: 0.4,
    tile: 1500,
    seconds: 160,
    top: 0,
    height: 80,
    opacity: 0.7,
    tone: "shade",
  },
  {
    seed: 11,
    cells: 4,
    from: 0.45,
    tile: 1100,
    seconds: 100,
    top: 5,
    height: 75,
    opacity: 0.85,
    tone: "light",
  },
  {
    seed: 23,
    cells: 3,
    from: 0.48,
    tile: 800,
    seconds: 60,
    top: 28,
    height: 70,
    opacity: 0.6,
    tone: "light",
  },
] as const;

const moods = {
  morning: {
    label: "Morning",
    filter: "brightness(1.08) saturate(0.9)",
    tint: "bg-gradient-to-b from-sky-300/35 via-rose-100/15 to-transparent",
    light: "#fffaf0",
    shade: "#7f9bbd",
    clouds: 1,
  },
  evening: {
    label: "Evening",
    filter: "sepia(0.18) saturate(1.15) brightness(0.95)",
    tint: "bg-gradient-to-b from-indigo-900/30 via-orange-500/20 to-transparent",
    light: "#ffc79c",
    shade: "#7d4f6d",
    clouds: 1,
  },
  night: {
    label: "Night",
    filter: "brightness(0.42) saturate(0.6)",
    tint: "bg-gradient-to-b from-slate-950/70 via-blue-950/45 to-slate-950/30",
    light: "#8f9fc4",
    shade: "#3d4c73",
    clouds: 0.65,
  },
};
type Mood = keyof typeof moods;

const layer = (
  mask: string,
  color: string,
  tile: number,
  seconds: number,
  box: CSSProperties,
) =>
  ({
    maskImage: mask,
    backgroundColor: color,
    "--tile": `${tile}px`,
    "--time": `${seconds}s`,
    ...box,
  }) as CSSProperties;

const fade =
  "transition-opacity duration-[1500ms] motion-reduce:transition-none";
const enter = (delay: number) => ({ "--delay": `${delay}s` }) as CSSProperties;

export default function Hero() {
  const [mood, setMood] = useState<Mood>("evening");
  const current = moods[mood];
  const night = mood === "night";
  const [masks, setMasks] = useState<string[]>([]);

  useEffect(
    () => setMasks(CLOUDS.map((c) => cloudMask(c.seed, c.cells, c.from))),
    [],
  );

  return (
    <section
      className={`${styles.hero} relative flex items-end overflow-hidden bg-brown text-cream`}
    >
      <div className={`${styles.stage} absolute inset-0`}>
        <div className={styles.photo}>
          <Image
            src={`${SITE}/images/jodhpur/hero.jpg`}
            alt="The Aravalli hills above Mount Abu at golden hour"
            fill
            priority
            sizes="(max-width: 700px) 220vw, 100vw"
            className="object-cover transition-[filter] duration-[1500ms] motion-reduce:transition-none"
            style={{ filter: current.filter }}
          />
          <div aria-hidden="true">
            {Object.entries(moods).map(([key, m]) => (
              <div
                key={key}
                className={`absolute inset-0 ${m.tint} ${fade} ${mood === key ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Keeps the text readable in every mood. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.82),rgb(0_0_0/0.6)_50%,rgb(0_0_0/0.15)_75%,transparent)] sm:bg-[linear-gradient(to_right,rgb(0_0_0/0.5),transparent_65%),linear-gradient(to_top,rgb(0_0_0/0.72),rgb(0_0_0/0.3)_45%,transparent_75%)]"
      />

      {/* Sky: above the shading so it stays visible, below the text. */}
      <div
        aria-hidden="true"
        className={`${styles.stage} pointer-events-none absolute inset-0`}
      >
        <div
          className={styles.sky}
          style={{ "--horizon": HORIZON } as CSSProperties}
        >
          <div
            className={`absolute inset-0 ${fade} ${night ? "opacity-100" : "opacity-0"}`}
          >
            {STARS.map(([x, y, size], i) => (
              <span
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: size,
                  height: size,
                }}
              />
            ))}
          </div>
          <div
            className={`absolute inset-0 ${fade}`}
            style={{ opacity: current.clouds }}
          >
            {masks.map((mask, i) => {
              const c = CLOUDS[i];
              return (
                <div
                  key={c.seed}
                  className={styles.layer}
                  style={layer(mask, current[c.tone], c.tile, c.seconds, {
                    top: `${c.top}%`,
                    height: `${c.height}%`,
                    opacity: c.opacity,
                  })}
                />
              );
            })}
          </div>
        </div>
      </div>

      <fieldset className="absolute right-4 top-4 z-10 flex rounded-full border border-cream/30 bg-black/45 p-1 sm:right-8 sm:top-6">
        <legend className="sr-only">Time of day in the photo</legend>
        {(Object.keys(moods) as Mood[]).map((key) => (
          <label
            key={key}
            className="cursor-pointer rounded-full has-[:checked]:bg-cream has-[:checked]:text-brown has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
          >
            <input
              type="radio"
              name="mood"
              value={key}
              checked={mood === key}
              onChange={() => setMood(key)}
              className="sr-only"
            />
            <span className="flex min-h-11 items-center px-3 text-sm font-semibold">
              {moods[key].label}
            </span>
          </label>
        ))}
      </fieldset>

      <div
        className={`${styles.copy} relative mx-auto w-full max-w-6xl px-5 pb-24 pt-24 [text-shadow:0_1px_8px_rgb(0_0_0/0.5)] sm:px-8 sm:pb-16`}
      >
        <div className={styles.enter} style={enter(0.15)}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">
            Mount Abu · India
          </p>
          <h1 className="mt-3 font-serif text-5xl font-semibold leading-none sm:text-7xl">
            Two houses in the hills
          </h1>
        </div>
        <p
          className={`${styles.enter} ${styles.lead} mt-4 max-w-md`}
          style={enter(0.45)}
        >
          A small collection of boutique hotels, run by one family, high in the
          Aravalli hills.
        </p>
        <div
          className={`${styles.enter} ${styles.action} mt-6`}
          style={enter(0.75)}
        >
          <a
            href="#hotels"
            className="inline-flex min-h-12 items-center rounded-sm bg-cream px-6 text-sm font-semibold text-brown [text-shadow:none]"
          >
            Check availability
          </a>
        </div>
      </div>
    </section>
  );
}

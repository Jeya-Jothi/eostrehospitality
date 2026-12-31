import type { CSSProperties } from "react";
import Reveal from "./Reveal";

const SITE = "https://www.eostrehospitality.com";

const columns = [
  {
    title: "Hotels",
    links: [
      ["The Plum", `${SITE}/the-plum`],
      ["Jodhpur House", `${SITE}/jodhpur-house`],
      ["All hotels", `${SITE}/hotels`],
    ],
  },
  {
    title: "Explore",
    links: [
      ["Mount Abu", `${SITE}/destination`],
      ["About", `${SITE}/about`],
      ["Offers", `${SITE}/offers`],
    ],
  },
  {
    title: "Talk to us",
    links: [
      ["WhatsApp", "https://wa.me/919358865858"],
      ["+91 93588 65858", "tel:+919358865858"],
      ["Enquiry form", `${SITE}/reserve`],
      ["Contact", `${SITE}/contact`],
    ],
  },
];

// Each ridge starts and ends at the same height, so the loop has no jump.
const layers = [
  {
    name: "hill-back",
    fill: "#453126",
    line: 0.25,
    ridge:
      "M0 30 C40 30 90 46 130 46 C170 46 185 10 230 10 C280 10 315 30 360 30",
  },
  {
    name: "hill-middle",
    fill: "#3e2b21",
    line: 0.45,
    ridge:
      "M0 52 C35 52 65 28 100 28 C135 28 150 54 190 54 C230 54 240 34 280 34 C315 34 325 52 360 52",
  },
  {
    name: "hill-front",
    fill: "#2d1f17",
    line: 0.85,
    ridge:
      "M0 72 C20 72 30 58 50 58 C70 58 80 74 100 74 C128 74 142 52 170 52 C194 52 206 76 230 76 C254 76 266 62 290 62 C318 62 332 72 360 72",
  },
];

// Both sit exactly on the front ridge.
const houses = [
  [50, 58],
  [170, 52],
  [290, 62],
];
const lamps = [
  [100, 74, 14, -9],
  [230, 76, 12, -3],
];

function Lamp({
  x,
  y,
  time,
  delay,
}: {
  x: number;
  y: number;
  time: number;
  delay: number;
}) {
  return (
    <g
      className="lamp"
      fill="#f2b866"
      stroke="none"
      style={{ "--time": `${time}s`, "--delay": `${delay}s` } as CSSProperties}
    >
      <circle cx={x} cy={y} r="6" opacity="0.22" />
      <circle cx={x} cy={y} r="2" />
    </g>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brown pt-14 pb-28 text-cream sm:pb-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal
          as="p"
          className="max-w-lg font-serif text-4xl font-semibold leading-tight sm:text-5xl"
        >
          We’ll leave a lamp on for you.
        </Reveal>
        <Reveal as="p" className="mt-3 font-serif text-xl" delay={0.1}>
          The Eostre family
        </Reveal>

        <svg
          aria-hidden="true"
          viewBox="0 0 360 90"
          className="mt-8 block h-auto w-full"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {layers.map((layer) => (
            <g key={layer.name} className={layer.name}>
              {[-360, 0].map((offset) => (
                <g key={offset} transform={`translate(${offset} 0)`}>
                  <path
                    d={`${layer.ridge} L361 90 L0 90 Z`}
                    fill={layer.fill}
                    stroke="none"
                  />
                  <path
                    vectorEffect="non-scaling-stroke"
                    d={layer.ridge}
                    opacity={layer.line}
                  />
                  {layer.name === "hill-front" && (
                    <>
                      {houses.map(([x, y]) => (
                        <path
                          key={x}
                          vectorEffect="non-scaling-stroke"
                          fill={layer.fill}
                          d={`M${x - 6} ${y}v-7l6-5 6 5v7z M${x - 1.5} ${y}v-4h3v4`}
                        />
                      ))}
                      {lamps.map(([x, y, time, delay]) => (
                        <g key={x}>
                          <path
                            vectorEffect="non-scaling-stroke"
                            d={`M${x} ${y}v-10M${x - 2.5} ${y - 14}h5`}
                          />
                          <Lamp x={x} y={y - 12} time={time} delay={delay} />
                        </g>
                      ))}
                    </>
                  )}
                </g>
              ))}
            </g>
          ))}
        </svg>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 border-t border-cream/25 pt-8 sm:grid-cols-3">
          {columns.map((column, index) => (
            <Reveal
              as="nav"
              key={column.title}
              aria-label={column.title}
              delay={index * 0.12}
            >
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">
                {column.title}
              </h2>
              <ul className="mt-2">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 border-t border-cream/25 pt-4 text-sm">
          <p>© 2026 Eostre Hospitality LLP</p>
          <p>Mount Abu, Rajasthan, India</p>
          <a
            href={`${SITE}/privacy`}
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            Privacy policy
          </a>
        </div>
      </div>
    </footer>
  );
}

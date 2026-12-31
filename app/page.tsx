import Image from "next/image";
import BookLinks from "../components/BookLinks";
import { hotels, rows } from "./data";
import Destination from "../components/Destination";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Reservations from "../components/Reservations";
import Reveal from "../components/Reveal";
import Story from "../components/Story";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const section = `${wrap} py-14 sm:py-20`;
const h2 = "font-serif text-4xl font-semibold leading-tight sm:text-5xl";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.2em]";
const button =
  "flex min-h-12 items-center justify-center rounded-sm px-5 text-center text-sm font-semibold text-cream";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <section id="hotels" aria-labelledby="hotels-title" className={section}>
          <Reveal as="p" className={eyebrow}>
            The collection
          </Reveal>
          <Reveal as="h2" id="hotels-title" className={`${h2} mt-2`} delay={0.1}>
            Where you might stay
          </Reveal>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-8">
            {hotels.map((h, index) => (
              <Reveal
                as="article"
                key={h.name}
                className="flex flex-col"
                delay={index * 0.12}
              >
                <div
                  className={`relative aspect-[4/3] border-b-4 bg-brown/10 ${h.border}`}
                >
                  <Image
                    src={h.image}
                    alt={`${h.name} exterior`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className={`${eyebrow} ${h.text} mt-4`}>{h.kind}</p>
                <h3 className="mt-1 font-serif text-3xl font-semibold">
                  {h.name}
                </h3>
                <p className="mt-2 grow leading-relaxed">{h.description}</p>
                <a
                  href={h.book}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${button} ${h.bg} mt-4`}
                >
                  Check availability
                  <span className="sr-only">
                    {" "}
                    at {h.name} (opens in a new tab)
                  </span>
                </a>
                <a
                  href={h.page}
                  className="mt-1 self-start py-3 text-sm underline"
                >
                  Explore {h.name}
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="compare-title"
          className={`${wrap} pb-14 sm:pb-20`}
        >
          <Reveal as="h2" id="compare-title" className={h2}>
            Compare the two hotels
          </Reveal>
          <table className="mt-6 w-full table-fixed text-left text-sm sm:text-base">
            <thead className="sticky top-0 bg-cream">
              <tr>
                {hotels.map((h) => (
                  <th
                    key={h.name}
                    scope="col"
                    className={`border-b-2 ${h.border} ${h.text} py-3 pr-3 font-serif text-xl sm:text-2xl`}
                  >
                    {h.name}
                  </th>
                ))}
              </tr>
            </thead>
            {rows.map(([label, plum, jodhpur], index) => (
              <Reveal
                as="tbody"
                key={label}
                className="border-b border-brown/20"
                delay={index * 0.08}
              >
                <tr>
                  <th
                    colSpan={2}
                    scope="rowgroup"
                    className="pt-3 text-xs font-semibold text-brown/70"
                  >
                    {label}
                  </th>
                </tr>
                <tr className="align-top">
                  <td className="py-1 pb-3 pr-3">{plum}</td>
                  <td className="py-1 pb-3">{jodhpur}</td>
                </tr>
              </Reveal>
            ))}
          </table>
        </section>

        <Story />

        <Destination />

        <Reservations />
      </main>

      <Footer />
    </>
  );
}

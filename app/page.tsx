import Image from "next/image";
import BookLinks from "../components/BookLinks";
import { hotels, rows } from "./data";
import Header from "../components/Header";

const SITE = "https://www.eostrehospitality.com";
const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const section = `${wrap} py-14 sm:py-20`;
const h2 = "font-serif text-4xl font-semibold leading-tight sm:text-5xl";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.2em]";
const button =
  "flex min-h-12 items-center justify-center rounded-sm px-5 text-center text-sm font-semibold text-cream";

const reasons = [
  [
    "Direct rates",
    "Book with us and you pay what the room costs, with no platform margin.",
  ],
  [
    "Personally confirmed",
    "A real person checks availability and calls you back.",
  ],
  ["Local by default", "Drivers, guides and kitchens we use ourselves."],
];

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <section className="relative flex min-h-[32rem] items-end bg-brown text-cream sm:min-h-[40rem]">
          <Image
            src={`${SITE}/images/jodhpur/hero.jpg`}
            alt="The Aravalli hills above Mount Abu at golden hour"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
          <div className={`${wrap} relative w-full py-10 sm:py-16`}>
            <p className={eyebrow}>Mount Abu · India</p>
            <h1 className="mt-3 font-serif text-5xl font-semibold leading-none sm:text-7xl">
              Two houses in the hills
            </h1>
            <p className="mt-4 max-w-md">
              A small collection of boutique hotels, run by one family, high in
              the Aravalli hills.
            </p>
            <a
              href="#hotels"
              className="mt-6 inline-flex min-h-12 items-center rounded-sm bg-cream px-6 text-sm font-semibold text-brown"
            >
              Check availability
            </a>
          </div>
        </section>

        <section id="hotels" aria-labelledby="hotels-title" className={section}>
          <p className={eyebrow}>The collection</p>
          <h2 id="hotels-title" className={`${h2} mt-2`}>
            Where you might stay
          </h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-8">
            {hotels.map((h) => (
              <article key={h.name} className="flex flex-col">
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
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="compare-title"
          className={`${wrap} pb-14 sm:pb-20`}
        >
          <h2 id="compare-title" className={h2}>
            Compare the two hotels
          </h2>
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
            {rows.map(([label, plum, jodhpur]) => (
              <tbody key={label} className="border-b border-brown/20">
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
              </tbody>
            ))}
          </table>
        </section>

        <section className="border-t border-brown/15">
          <div className={`${section} grid gap-10 sm:grid-cols-2`}>
            <div>
              <p className={eyebrow}>Eostre Hospitality</p>
              <h2 className={`${h2} mt-2`}>Small houses, kept properly</h2>
              <p className="mt-4 max-w-prose leading-relaxed">
                Hospitality, to us, is the quality of being expected: a room
                made ready, a lamp left on. Both houses are family-run, with
                rooms that are genuinely clean and service that is genuinely
                warm.
              </p>
              <a href={`${SITE}/about`} className="inline-block py-3 underline">
                Our story
              </a>
            </div>
            <dl className="grid content-start gap-6">
              {reasons.map(([title, body]) => (
                <div key={title} className="border-t border-brown/20 pt-4">
                  <dt className="font-serif text-2xl font-semibold">{title}</dt>
                  <dd>{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="relative flex min-h-[26rem] items-end bg-brown text-cream">
          <Image
            src={`${SITE}/images/plum/exterior-44.jpg`}
            alt="Mount Abu at night, lights across the hillside"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />
          <div className={`${wrap} relative w-full py-10 sm:py-14`}>
            <p className={eyebrow}>The destination</p>
            <h2 className={`${h2} mt-2`}>Mount Abu, after everyone leaves</h2>
            <p className="mt-3 max-w-prose">
              The town sits at 1,220 metres in the Aravallis, cool when the
              desert below is not.
            </p>
            <a
              href={`${SITE}/destination`}
              className="inline-block py-3 underline"
            >
              Explore Mount Abu
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-brown pt-14 pb-28 text-cream sm:pb-14">
        <div className={wrap}>
          <h2 className={h2}>Need help choosing?</h2>
          <div className="mt-4 flex flex-wrap gap-x-6 underline">
            <a className="py-3" href="https://wa.me/919358865858">
              WhatsApp us
            </a>
            <a className="py-3" href="tel:+919358865858">
              +91 93588 65858
            </a>
            <a className="py-3" href={`${SITE}/reserve`}>
              Enquiry form
            </a>
            <a className="py-3" href={`${SITE}/privacy`}>
              Privacy policy
            </a>
          </div>
          <p className="mt-6 text-sm">
            © 2026 Eostre Hospitality LLP, Mount Abu, Rajasthan
          </p>
        </div>
      </footer>

      <details className="fixed inset-x-0 bottom-0 z-30 border-t border-brown/20 bg-cream p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
        <summary className={`${button} cursor-pointer list-none bg-brown`}>
          Check availability
        </summary>
        <div className="pt-3">
          <BookLinks />
        </div>
      </details>
    </>
  );
}

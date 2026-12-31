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

export default function Footer() {
  return (
    <footer className="bg-brown pt-14 pb-28 text-cream sm:pb-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="max-w-lg font-serif text-4xl font-semibold leading-tight sm:text-5xl">
          We’ll leave a lamp on for you.
        </p>
        <p className="mt-3 font-serif text-xl">The Eostre family</p>

        <svg
          aria-hidden="true"
          viewBox="0 0 360 70"
          className="mt-8 h-auto w-full max-w-md"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 58 C30 52 44 30 68 34 S104 55 128 40 S166 6 190 18 S222 46 246 36 S286 22 308 38 S340 56 358 54" />
          <path
            opacity=".5"
            d="M2 66 C44 62 70 46 104 52 S160 68 204 50 S262 40 292 54 S336 66 358 64"
          />
          <path d="M184 30v-6l5-4 5 4v6z" />
        </svg>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 border-t border-cream/25 pt-8 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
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
            </nav>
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

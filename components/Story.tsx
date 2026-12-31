"use client";

import Image from "next/image";
import { LuMapPin, LuPhoneCall, LuTag } from "react-icons/lu";
import Reveal from "./Reveal";

const SITE = "https://www.eostrehospitality.com";

const points = [
  {
    Icon: LuTag,
    title: "Direct rates",
    body: "Book with us and there’s no platform margin in the price.",
  },
  {
    Icon: LuPhoneCall,
    title: "Personally confirmed",
    body: "A real person checks your dates and calls you back.",
  },
  {
    Icon: LuMapPin,
    title: "Local by default",
    body: "We point you to drivers, guides and kitchens we use ourselves.",
  },
];

export default function Story() {
  return (
    <section
      aria-labelledby="story-title"
      className="border-t border-brown/15"
    >
      <div className="mx-auto grid max-w-6xl gap-y-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.85fr] lg:grid-rows-[auto_1fr] lg:gap-x-20">
        <Reveal as="div" className="lg:col-start-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">
            Our houses
          </p>
          <h2
            id="story-title"
            className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          >
            Small houses, kept properly
          </h2>
        </Reveal>

        <Reveal
          as="figure"
          className="relative mb-6 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          delay={0.12}
        >
          <div className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-brown/10">
            <Image
              src={`${SITE}/images/plum/exterior-22.jpg`}
              alt="A tiled balcony walk at The Plum, looking out over the hills"
              fill
              sizes="(min-width: 1024px) 500px, 100vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-[4000ms] motion-safe:ease-out motion-safe:group-hover:scale-110"
            />
          </div>
          <figcaption className="absolute -bottom-6 left-3 max-w-60 rounded-2xl bg-cream p-4 shadow-lg shadow-brown/15 lg:-left-8">
            <span className="block font-serif text-xl font-semibold text-plum">
              The Plum
            </span>
            <span className="block text-sm">
              The balcony walk, looking out over the hills
            </span>
          </figcaption>
        </Reveal>

        <div className="lg:col-start-1">
          <Reveal as="div">
            <p className="max-w-prose leading-relaxed">
              We are one family looking after two houses in Mount Abu. We care
              about the everyday things: a clean room, a warm welcome and
              someone to ask when you need a hand.
            </p>
            <a
              href={`${SITE}/about`}
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              Our story
            </a>
          </Reveal>

          <ul className="mt-6 divide-y divide-brown/15 border-y border-brown/15">
            {points.map(({ Icon, title, body }, index) => (
              <Reveal
                as="li"
                key={title}
                className="flex gap-4 px-3 py-5 hover:bg-[#8a4b23]/10 motion-safe:transition-colors motion-safe:duration-500"
                delay={index * 0.1}
              >
                <Icon aria-hidden="true" className="mt-1 size-5 shrink-0" />
                <div>
                  <h3 className="font-serif text-2xl font-semibold leading-tight">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm">{body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

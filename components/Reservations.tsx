"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { hotels } from "../app/data";
import Reveal from "./Reveal";

type Field = "checkIn" | "checkOut";
type Errors = Partial<Record<Field, string>>;

// Local calendar date as YYYY-MM-DD, so string comparison follows date order.
function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

const choices = [
  {
    name: "The Plum",
    selected: "has-[:checked]:border-plum has-[:checked]:bg-plum",
  },
  {
    name: "Jodhpur House",
    selected: "has-[:checked]:border-blue has-[:checked]:bg-blue",
  },
  {
    name: "Not sure",
    selected: "has-[:checked]:border-brown has-[:checked]:bg-brown",
  },
];

const control =
  "block w-full min-w-0 appearance-none rounded-xl border border-brown/25 bg-white px-3 text-base outline-offset-2 scroll-mb-24 hover:border-brown/50 focus:border-brown focus:ring-4 focus:ring-brown/10 aria-[invalid=true]:border-red-800 motion-safe:transition";
const label = "mb-1.5 block text-sm font-semibold";
const step =
  "flex size-12 shrink-0 items-center justify-center text-xl hover:bg-brown/5 aria-disabled:opacity-30 motion-safe:transition";
const link = "inline-flex min-h-11 items-center underline underline-offset-4";

export default function Reservations() {
  const [hotel, setHotel] = useState("Not sure");
  const [min, setMin] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => setMin(today()), []);

  const nights =
    checkIn && checkOut && checkIn >= min && checkOut > checkIn
      ? Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000)
      : 0;
  const photos = hotels.filter((h) => hotel === "Not sure" || h.name === hotel);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const value = (key: string) =>
      String(new FormData(form).get(key) ?? "").trim();
    const from = value("checkIn");
    const to = value("checkOut");

    const next: Errors = {};
    if (!from) next.checkIn = "Choose a check-in date.";
    else if (from < today()) next.checkIn = "Check-in can’t be in the past.";
    if (!to) next.checkOut = "Choose a check-out date.";
    else if (to < today()) next.checkOut = "Check-out can’t be in the past.";
    else if (from && to <= from)
      next.checkOut = "Check-out must be after check-in.";
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLInputElement).focus();
      return;
    }

    const message = value("message");
    const text = [
      "Hello Eostre family, I’m planning a stay.",
      `Hotel: ${hotel}`,
      `Check-in: ${from}`,
      `Check-out: ${to}`,
      `Guests: ${guests}`,
      message && `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/919358865858?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const date = (
    id: Field,
    title: string,
    value: string,
    set: (v: string) => void,
    earliest: string,
  ) => (
    <div className="min-w-0">
      <label htmlFor={id} className={label}>
        {title}
      </label>
      <input
        type="date"
        id={id}
        name={id}
        min={earliest}
        value={value}
        required
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `${id}-error` : undefined}
        onChange={(e) => {
          set(e.target.value);
          setErrors((old) => ({ ...old, [id]: undefined }));
        }}
        className={`${control} h-12`}
      />
      {errors[id] && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-800">
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <section
      id="reservations"
      aria-labelledby="reservations-title"
      className="border-t border-brown/15"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal
            as="h2"
            id="reservations-title"
            className="font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          >
            Tell us about your trip
          </Reveal>
          <Reveal as="p" className="mt-3 max-w-md leading-relaxed" delay={0.1}>
            Share your dates, and let’s start planning your days in the hills.
          </Reveal>

          <div className="mt-6 grid aspect-[4/3] auto-cols-fr grid-flow-col gap-2 overflow-hidden rounded-2xl">
            {photos.map((h, index) => (
              <Reveal
                as="figure"
                key={h.name}
                className="relative bg-brown/10"
                delay={index * 0.1}
              >
                <Image
                  src={h.image}
                  alt={`${h.name} exterior`}
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />
                <figcaption
                  className={`absolute bottom-2 left-2 rounded-full px-3 py-1 text-xs font-semibold text-cream ${h.bg}`}
                >
                  {h.name}
                </figcaption>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-x-6 text-sm">
            <a href="tel:+919358865858" className={link}>
              Call us
            </a>
            {hotels.map((h) => (
              <a
                key={h.name}
                href={h.book}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link} ${h.text}`}
              >
                Book {h.name} online
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>

        <Reveal
          as="form"
          noValidate
          onSubmit={submit}
          className="grid content-start gap-5 self-start rounded-3xl border border-brown/10 bg-white/60 p-4 shadow-xl shadow-brown/10 sm:p-8"
        >
          <fieldset>
            <legend className={label}>Hotel</legend>
            <div className="grid grid-cols-3 gap-2">
              {choices.map((c) => (
                <label
                  key={c.name}
                  className={`group flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-brown/25 bg-white p-2 text-center font-serif text-lg font-semibold leading-tight has-[:checked]:text-cream has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 motion-safe:transition ${c.selected}`}
                >
                  <input
                    type="radio"
                    name="hotel"
                    value={c.name}
                    checked={hotel === c.name}
                    onChange={() => setHotel(c.name)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="font-sans text-sm opacity-0 group-has-[:checked]:opacity-100"
                  >
                    ✓
                  </span>
                  {c.name}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <div className="grid grid-cols-2 items-start gap-2 sm:gap-4">
              {date("checkIn", "Check-in", checkIn, setCheckIn, min)}
              {date(
                "checkOut",
                "Check-out",
                checkOut,
                setCheckOut,
                checkIn || min,
              )}
            </div>
            <p aria-live="polite" className="mt-2 text-sm font-semibold">
              {nights > 0 && `${nights} ${nights === 1 ? "night" : "nights"}`}
            </p>
          </div>

          <div role="group" aria-labelledby="guests-label">
            <span id="guests-label" className={label}>
              Guests
            </span>
            <div className="flex h-12 items-center justify-between overflow-hidden rounded-xl border border-brown/25 bg-white">
              <button
                type="button"
                className={step}
                aria-label="Remove a guest"
                aria-disabled={guests === 1}
                onClick={() => setGuests((n) => Math.max(1, n - 1))}
              >
                −
              </button>
              <output aria-live="polite" className="font-semibold">
                {guests} {guests === 1 ? "guest" : "guests"}
              </output>
              <button
                type="button"
                className={step}
                aria-label="Add a guest"
                onClick={() => setGuests((n) => n + 1)}
              >
                +
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="message" className={label}>
              Message (optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              maxLength={500}
              className={`${control} py-3`}
            />
          </div>

          <button
            type="submit"
            className="group relative h-14 overflow-hidden rounded-xl bg-brown font-semibold text-cream shadow-md outline-offset-4 motion-safe:transition motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-lg motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-[#8a4b23] group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-safe:transition-transform motion-safe:duration-500"
            />
            <span className="relative flex items-center justify-center gap-2">
              <FaWhatsapp aria-hidden="true" className="size-5" />
              Send on WhatsApp
              <span
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
              >
                →
              </span>
            </span>
          </button>

          <p className="text-center text-sm">
            Our team confirms availability and rates. Sending a message doesn’t
            book a room.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

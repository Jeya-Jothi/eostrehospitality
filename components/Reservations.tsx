"use client";

import { useEffect, useState, type FormEvent } from "react";
import { hotels } from "../app/data";

type Field = "checkIn" | "checkOut" | "guests";
type Errors = Partial<Record<Field, string>>;

// Local calendar date as YYYY-MM-DD, so string comparison follows date order.
function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

const control =
  "mt-1 block min-h-12 w-full min-w-0 scroll-mb-24 appearance-none rounded-sm border border-brown/50 bg-white/60 px-3 py-2 text-base aria-[invalid=true]:border-red-800";
const link = "inline-flex min-h-11 items-center underline underline-offset-4";

function ErrorText({ id, text }: { id: Field; text?: string }) {
  return text ? (
    <p id={`${id}-error`} className="mt-1 text-sm text-red-800">
      {text}
    </p>
  ) : null;
}

export default function Reservations() {
  const [min, setMin] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => setMin(today()), []);

  const a11y = (id: Field) => ({
    id,
    name: id,
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
    onInput: () => setErrors((e) => ({ ...e, [id]: undefined })),
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const from = value("checkIn");
    const to = value("checkOut");
    const guests = Number(value("guests"));

    const next: Errors = {};
    if (!from) next.checkIn = "Choose a check-in date.";
    else if (from < today()) next.checkIn = "Check-in can’t be in the past.";
    if (!to) next.checkOut = "Choose a check-out date.";
    else if (to < today()) next.checkOut = "Check-out can’t be in the past.";
    else if (from && to <= from)
      next.checkOut = "Check-out must be after check-in.";
    if (!Number.isInteger(guests) || guests < 1)
      next.guests = "Enter at least 1 guest.";
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLInputElement).focus();
      return;
    }

    const message = value("message");
    const text = [
      "Hello Eostre family, I’m planning a stay.",
      `Hotel: ${value("hotel")}`,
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

  return (
    <section
      id="reservations"
      aria-labelledby="reservations-title"
      className="border-t border-brown/20"
    >
      <div className="mx-auto max-w-2xl px-5 py-14 sm:px-8 sm:py-20">
        <h2
          id="reservations-title"
          className="font-serif text-4xl font-semibold leading-tight sm:text-5xl"
        >
          Tell us about your trip
        </h2>
        <p className="mt-2">
          A few details are enough to start the conversation.
        </p>

        <form
          noValidate
          onSubmit={submit}
          className="mt-8 grid gap-5 sm:grid-cols-2"
        >
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-semibold">Hotel</legend>
            <div className="mt-1 grid gap-2 sm:grid-cols-3">
              {[
                ...hotels.map((h) => [h.name, h.border] as const),
                ["Not sure", "border-brown"] as const,
              ].map(([name, border]) => (
                <label
                  key={name}
                  className={`flex min-h-12 items-center gap-2 border-l-4 bg-white/60 px-3 ${border}`}
                >
                  <input
                    type="radio"
                    name="hotel"
                    value={name}
                    defaultChecked={name === "Not sure"}
                    className="size-4 accent-brown"
                  />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="min-w-0">
            <label htmlFor="checkIn" className="text-sm font-semibold">
              Check-in
            </label>
            <input
              type="date"
              min={min}
              {...a11y("checkIn")}
              onChange={(e) => setCheckIn(e.target.value)}
              required
              className={control}
            />
            <ErrorText id="checkIn" text={errors.checkIn} />
          </div>
          <div className="min-w-0">
            <label htmlFor="checkOut" className="text-sm font-semibold">
              Check-out
            </label>
            <input
              type="date"
              min={checkIn || min}
              {...a11y("checkOut")}
              required
              className={control}
            />
            <ErrorText id="checkOut" text={errors.checkOut} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="guests" className="text-sm font-semibold">
              Guests
            </label>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              defaultValue={2}
              {...a11y("guests")}
              required
              className={control}
            />
            <ErrorText id="guests" text={errors.guests} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="text-sm font-semibold">
              Message (optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              maxLength={500}
              className={control}
            />
          </div>

          <button
            type="submit"
            className="min-h-12 rounded-sm bg-brown px-6 font-semibold text-cream sm:col-span-2"
          >
            Send on WhatsApp
          </button>
        </form>

        <p className="mt-3 text-sm">
          Our team confirms availability and rates. Sending a message doesn’t
          book a room.
        </p>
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
    </section>
  );
}

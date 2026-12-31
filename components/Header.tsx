"use client";

import { useEffect, useRef, useState } from "react";
import BookLinks from "./BookLinks";

const SITE = "https://www.eostrehospitality.com";
const WHATSAPP = "https://wa.me/919358865858";
const PHONE = "tel:+919358865858";

const nav = [
  ["Hotels", `${SITE}/hotels`],
  ["Mount Abu", `${SITE}/destination`],
  ["About", `${SITE}/about`],
  ["Offers", `${SITE}/offers`],
  ["Contact", `${SITE}/contact`],
];

const hotelLinks = [
  ["The Plum", `${SITE}/the-plum`],
  ["Jodhpur House", `${SITE}/jodhpur-house`],
];

const logo = "font-serif text-2xl font-semibold tracking-[0.2em]";
const icon = "flex size-11 items-center justify-center";

function Icon({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

const chat =
  "M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z";
const phone =
  "M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z";

export default function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const lock = (on: boolean) => {
    document.documentElement.style.overflow = on ? "hidden" : "";
  };
  const open = () => {
    menu.current?.showModal();
    lock(true);
  };
  const close = () => menu.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && menu.current?.close();
    desktop.addEventListener("change", onChange);
    return () => {
      desktop.removeEventListener("change", onChange);
      lock(false);
    };
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b motion-safe:transition-[background-color,border-color,box-shadow,backdrop-filter] motion-safe:duration-500 ${scrolled ? "border-brown/15 bg-cream/75 shadow-sm backdrop-blur-md" : "border-transparent bg-cream"}`}
      >
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <a href={SITE} className={logo}>
            EOSTRE
          </a>

          <nav
            aria-label="Main"
            className="hidden gap-5 text-xs font-semibold uppercase tracking-[0.18em] lg:flex xl:gap-8"
          >
            {nav.map(([label, href]) => (
              <a key={label} href={href} className="whitespace-nowrap py-3">
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-1 lg:flex">
            <a href={WHATSAPP} aria-label="Chat on WhatsApp" className={icon}>
              <Icon d={chat} />
            </a>
            <a href={PHONE} aria-label="Call +91 93588 65858" className={icon}>
              <Icon d={phone} />
            </a>
            <details>
              <summary className="flex min-h-11 cursor-pointer list-none items-center whitespace-nowrap rounded-sm bg-brown px-4 text-sm font-semibold text-cream">
                Check availability
              </summary>
              <div className="absolute right-8 z-20 mt-2 w-80 border border-brown/20 bg-cream p-3 shadow-lg">
                <BookLinks />
              </div>
            </details>
          </div>

          <button
            type="button"
            onClick={open}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className={`${icon} lg:hidden`}
          >
            <Icon d="M4 7h16M4 12h16M4 17h16" />
          </button>
        </div>
      </header>

      {/* Outside the header: backdrop blur would otherwise trap a full-screen child. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        onClose={() => lock(false)}
        onClick={(e) => (e.target as HTMLElement).closest("a") && close()}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-cream px-5 pb-8 text-brown sm:px-8"
      >
        <div className="flex items-center justify-between py-3">
          <span className={logo}>EOSTRE</span>
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className={icon}
          >
            <Icon d="M6 6l12 12M18 6L6 18" />
          </button>
        </div>

        <nav aria-label="Menu" className="font-serif text-3xl">
          <a
            href={`${SITE}/hotels`}
            className="block border-b border-brown/20 py-3"
          >
            Hotels
          </a>
          {hotelLinks.map(([label, href]) => (
            <a key={label} href={href} className="block py-2 pl-5 text-2xl">
              {label}
            </a>
          ))}
          {nav.slice(1).map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="block border-t border-brown/20 py-3"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="mt-6">
          <BookLinks />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold">
          <a
            href={WHATSAPP}
            className="flex min-h-12 items-center justify-center gap-2 border border-brown/30"
          >
            <Icon d={chat} />
            WhatsApp
          </a>
          <a
            href={PHONE}
            className="flex min-h-12 items-center justify-center gap-2 border border-brown/30"
          >
            <Icon d={phone} />
            Call
          </a>
        </div>
      </dialog>
    </>
  );
}

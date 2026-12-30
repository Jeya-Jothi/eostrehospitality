const SITE = "https://www.eostrehospitality.com";

export const hotels = [
  {
    name: "The Plum",
    page: `${SITE}/the-plum`,
    book: "https://book.eostrehospitality.com/the-plum-mount-abu",
    image: `${SITE}/properties/the-plum/images/exterior-9.webp`,
    kind: "Boutique hillside hotel",
    description:
      "Generous rooms, warm hospitality and a peaceful terrace in the fresh mountain air of Mount Abu.",
    text: "text-plum",
    bg: "bg-plum",
    border: "border-plum",
  },
  {
    name: "Jodhpur House",
    page: `${SITE}/jodhpur-house`,
    book: "https://www.secure-booking-engine.com/accounts/U5u_alkWZQQ9AJQa_2lRYA/properties/R6fnQczBfY_DHHbt1WHfCA/booking-engine/web/source/4wsctBw6Oq6j-g9XuxeRzQ/#!/rooms",
    image: `${SITE}/properties/jodhpur-house/images/exterior-dusk.jpg`,
    kind: "Hillside stay",
    description:
      "Air-conditioned rooms with private bathrooms, a terrace, an on-site restaurant and round-the-clock front desk support.",
    text: "text-blue",
    bg: "bg-blue",
    border: "border-blue",
  },
] as const;

// [label, The Plum, Jodhpur House]. Taken from the live hotel pages.
export const rows: [string, string, string][] = [
  ["Area", "Janta Colony, Kumarwada", "Mali Colony"],
  ["Room types", "3", "2"],
  [
    "Family Suite",
    "4 guests, 2 large double beds",
    "Listed for 2 adults. Confirm before booking",
  ],
  [
    "Food",
    "Indian restaurant, vegetarian and vegan options",
    "On-site restaurant, Asian and buffet breakfast",
  ],
  ["Pets", "Allowed. Ask about conditions", "Not allowed"],
  ["Parking", "Ask the hotel", "No on-site parking"],
  [
    "Children",
    "All ages. 7 and over count as adults",
    "All ages. 18 and over count as adults",
  ],
  ["Extra beds", "Ask the hotel", "Not available"],
  ["Check-in", "14:00 to 23:30", "14:00 to 23:00"],
  ["Check-out", "08:00 to 10:00", "Ask the hotel"],
  ["Front desk", "Ask the hotel", "24 hours"],
];

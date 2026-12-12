// All invitation content lives here — edit this file to personalise the template.

export const C = {
  bg: "#FBF8F1",
  ink: "#3A4039",
  green: "#4A6151",
  greenDark: "#2F4137",
  greenMid: "#587261",
  greenDeep: "#3E5341",
  sage: "#8FA58B",
  gold: "#C7A24B",
  goldLight: "#D8BE84",
  muted: "#79817A",
  card: "#FFFDF8",
  cream: "#F6EFDD",
};

export const F = {
  body: 'var(--font-sn-body), "Cormorant Garamond", Georgia, serif',
  script: 'var(--font-mea), "Mea Culpa", cursive',
  sans: 'var(--font-montserrat), "Montserrat", sans-serif',
  deco: 'var(--font-cinzel-decorative), "Cinzel Decorative", serif',
  serif: 'var(--font-serif), "Playfair Display", serif',
  marcellus: 'var(--font-marcellus), "Marcellus", serif',
};

export const invitation = {
  bride: "Nilasha",
  groom: "Savindu",
  initials: ["N", "S"] as const,
  parents: {
    bride: "Mr. & Mrs. Ediriweera",
    groom: "Mr. & Mrs. Weerasekara",
  },
  // ISO date-time with Sri Lanka offset — drives the countdown & calendar links
  weddingStart: "2027-01-29T09:00:00+05:30",
  weddingEnd: "2027-01-29T16:00:00+05:30",
  dateLong: "Friday, January 29, 2027",
  dateShort: "29 . 01 . 27",
  timeLabel: "9:00 AM onwards",
  rsvpBy: "Kindly respond at your earliest convenience",
  maxGuests: 4,

  // Photos (set to null to show the "Your photo" placeholder)
  heroPhoto: "/photos/couple.webp" as string | null,
  storyPhoto: "/photos/story.webp" as string | null,

  events: [
    { icon: "utensils", title: "RECEPTION", time: "9:00 AM Onwards", place: "Kamatha Hotel, Ambalantota", detail: "Welcoming our guests to celebrate with us" },
    { icon: "rings", title: "PORUWA CEREMONY", time: "9:54 AM", place: "Kamatha Hotel, Ambalantota", detail: "Traditional Poruwa ceremony at the auspicious time" },
  ],

  dressCode: {
    title: "Formal / Traditional",
    text: "Sarees, osariyas and suits in soft sage, olive green, ivory or gold would be lovely.",
    palette: ["#4A6151", "#8FA58B", "#F8F3EA", "#D8BE84", "#C7A24B"],
  },

  venue: {
    name: "Kamatha Hotel",
    address: "Ambalantota, Sri Lanka",
    mapUrl: "https://maps.app.goo.gl/BRT14cHd7unLGV5r5?g_st=aw",
  },
};

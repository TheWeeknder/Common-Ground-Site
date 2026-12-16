// Single source of truth for site-wide links, contact info and SEO settings.

export const SITE_URL = "https://commongroundbarbershop.com";
export const SITE_NAME = "Common Ground Barbershop";
export const SITE_DESCRIPTION =
  "Common Ground Barbershop in Edmonton, AB. Classic haircuts, skin fades, beard trims and hot towel shaves. Book your appointment online.";

export const BOOKING_URL = "https://booking.barber-os.com/59";
export const INSTAGRAM_URL =
  "https://www.instagram.com/_commongroundbarbershop?igsi=d3ptcXE5eWZqdmVt";

// Shop details shown in the footer and in Google's structured data.
// TODO: fill in the real phone, email, street address and postal code.
// Empty fields are hidden on the site and left out of the structured data,
// so never put placeholder values here: Google reads them as real.
export const BUSINESS = {
  phone: "", // e.g. "(780) 555-1234"
  email: "", // e.g. "hello@commongroundbarbershop.com"
  streetAddress: "", // e.g. "10123 Whyte Ave NW"
  city: "Edmonton",
  region: "AB",
  postalCode: "", // e.g. "T6E 1Z1"
  hours: [
    // `label` is shown in the footer; `schema` is the schema.org format.
    { label: "Monday to Friday: 9am – 5:30pm", schema: "Mo-Fr 09:00-17:30" },
    { label: "Saturdays: 10am – 5:30pm", schema: "Sa 10:00-17:30" },
    { label: "Closed Sundays", schema: null },
  ],
};

export const NAV_LINKS = [
  { href: "/#about", label: "ABOUT US" },
  { href: "/services", label: "SERVICES" },
  { href: "/gallery", label: "PORTFOLIO" },
  { href: "/faqs", label: "FAQs" },
];

// Cropped to the monogram (no transparent padding) so sizing is predictable.
export const LOGO_SRC = "/final_commonground_logo_notext_cropped.png";
export const LOGO_WIDTH = 863;
export const LOGO_HEIGHT = 733;

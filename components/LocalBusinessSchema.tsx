import {
  BOOKING_URL,
  BUSINESS,
  INSTAGRAM_URL,
  LOGO_SRC,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

/**
 * Structured data (JSON-LD) that tells Google this site is a local barbershop.
 * schema.org has no "BarberShop" type; HairSalon is the closest standard one.
 * Phone, email and address are only included once they're filled in
 * lib/site.ts, so Google never sees placeholder values.
 */
export function LocalBusinessSchema() {
  const hasAddress = Boolean(BUSINESS.streetAddress && BUSINESS.postalCode);

  const schema = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}${LOGO_SRC}`,
    image: `${SITE_URL}/opengraph-image`,
    sameAs: [INSTAGRAM_URL],
    areaServed: { "@type": "City", name: `${BUSINESS.city}, ${BUSINESS.region}` },
    openingHours: BUSINESS.hours.map((h) => h.schema).filter(Boolean),
    potentialAction: {
      "@type": "ReserveAction",
      target: BOOKING_URL,
    },
    ...(BUSINESS.phone && { telephone: BUSINESS.phone }),
    ...(BUSINESS.email && { email: BUSINESS.email }),
    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.streetAddress,
        addressLocality: BUSINESS.city,
        addressRegion: BUSINESS.region,
        postalCode: BUSINESS.postalCode,
        addressCountry: "CA",
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values come from our own config.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}

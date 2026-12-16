"use client";

import React from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { BOOKING_URL, BUSINESS, INSTAGRAM_URL } from "@/lib/site";

/**
 * Footer Component
 * A pixel-faithful recreation of the salon footer.
 * 
 * Features:
 * - Next.js 14 App Router compatible
 * - Tailwind CSS for all styling
 * - Framer Motion for entrance animations
 * - Mobile-first responsive design
 * - Semantic HTML (footer, nav, address, etc.)
 */
export default function Footer() {
  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT", href: "/#about" },
    { name: "SERVICES", href: "/services" },
    { name: "POLICIES", href: "#" },
    { name: "PORTFOLIO", href: "/gallery" },
    { name: "FAQS", href: "/faqs" },
    { name: "BOOK NOW", href: BOOKING_URL },
  ];

  return (
    <footer className="bg-black text-white py-16 px-6 md:px-12 lg:px-20 font-sans selection:bg-white selection:text-black">
      <div className="max-w-[1300px] mx-auto">
        {/* Top Section: Location, Contact, Hours */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20"
        >
          
          {/* Main Location Heading */}
          <div className="lg:col-span-1">
            <h2 className="text-4xl md:text-5xl font-serif font-light tracking-widest uppercase leading-tight mb-8">
              Located at the heart of
              <br />
              Edmonton, AB
            </h2>
            <div className="flex gap-6">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity" aria-label="Instagram">
                <Instagram size={30} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[21px] tracking-[0.1em] uppercase mb-6 font-semibold">Contact</h3>
            {/* Phone and email come from BUSINESS in lib/site.ts; empty ones are hidden. */}
            <div className="space-y-2 text-md font-light">
              {BUSINESS.phone && (
                <p>
                  <a href={`tel:${BUSINESS.phone.replace(/[^\d+]/g, "")}`} className="hover:opacity-60 transition-opacity">
                    {BUSINESS.phone}
                  </a>
                </p>
              )}
              {BUSINESS.email && (
                <p>
                  <a href={`mailto:${BUSINESS.email}`} className="hover:opacity-60 transition-opacity">
                    {BUSINESS.email}
                  </a>
                </p>
              )}
              <p>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity">
                  Book online
                </a>
              </p>
            </div>
          </div>

          {/* Location Details */}
          <div>
            <h3 className="text-[21px] tracking-[0.1em] uppercase mb-6 font-semibold">Location</h3>
            <address className="not-italic space-y-2 text-md font-light">
              {BUSINESS.streetAddress && <p>{BUSINESS.streetAddress}</p>}
              <p>
                {BUSINESS.city}, {BUSINESS.region}
                {BUSINESS.postalCode && ` ${BUSINESS.postalCode}`}
              </p>
            </address>
          </div>

          {/* Salon Hours */}
          <div>
            <h3 className="text-[21px] tracking-[0.1em] uppercase mb-6 font-semibold">Shop Hours</h3>
            <div className="space-y-2 text-md font-light">
              {BUSINESS.hours.map((h) => (
                <p key={h.label}>{h.label}</p>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Navigation Links Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="border-t border-white/20 pt-12 pb-8"
        >
          <nav className="flex flex-wrap justify-between items-center gap-x-8 gap-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[14px] md:text-md tracking-[0.1em] font-light hover:opacity-60 transition-opacity uppercase"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </motion.div>

        {/* Bottom Credits */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-12"
        >
          <p className="text-[9px] tracking-[0.2em] uppercase font-light">
            Website by{" "}
            <a href="#" className="underline underline-offset-4 hover:opacity-100 transition-opacity text-blue-400">
              JP.Miranda
            </a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
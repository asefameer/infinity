"use client";

import { motion } from "framer-motion";

const links = {
  main: [
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Careers", href: "#" },
  ],
  brands: [
    { label: "Nova", href: "#nova" },
    { label: "Live the Moment", href: "#live" },
    { label: "Xforce", href: "#xforce" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Main links */}
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-6 text-white/60">
              Platform
            </h4>
            <ul className="space-y-3">
              {links.main.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-white/80 transition-colors"
                    data-cursor-hover
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-6 text-white/60">
              Brands
            </h4>
            <ul className="space-y-3">
              {links.brands.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-white/80 transition-colors"
                    data-cursor-hover
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-6 text-white/60">
              Connect
            </h4>
            <div className="flex flex-wrap gap-2">
              {links.social.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 border border-white/10 text-xs uppercase tracking-wider hover:border-white/30 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-cursor-hover
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10">
          <p className="text-sm text-white/40 text-center">
            © {new Date().getFullYear()} Infinity Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}


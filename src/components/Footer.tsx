"use client";

import { motion } from "framer-motion";
import { Instagram, Facebook, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#f7c948] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-2"
          >
            <div className="mb-3 sm:mb-4">
              <span className="text-3xl sm:text-4xl font-bold">
                <span className="text-white">T</span>
                <span className="text-[#f7c948]">O</span>
                <span className="text-white">T</span>
              </span>
            </div>
            <p className="text-[#f7c948] font-semibold text-sm sm:text-base mb-2">
              Taste Of Tomorrow
            </p>
            <p className="text-white/40 text-xs sm:text-sm mb-4 sm:mb-6 max-w-sm leading-relaxed">
              Premium smashed burgers and bold flavors in the heart of Model
              Town, Lahore.
            </p>
            <div className="flex gap-2 sm:gap-3">
              <motion.a
                href="https://www.instagram.com/totpakistan/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/60 hover:text-[#f7c948] hover:border-[#f7c948]/30 transition-all duration-300"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
              <motion.a
                href="https://facebook.com/tot.lahore"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/60 hover:text-[#f7c948] hover:border-[#f7c948]/30 transition-all duration-300"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-white font-bold text-sm sm:text-base mb-3 sm:mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { name: "Home", href: "#" },
                { name: "Menu", href: "#menu" },
                { name: "Full Menu", href: "#full-menu" },
                { name: "Location", href: "#location" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/40 hover:text-[#f7c948] transition-colors text-xs sm:text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-white font-bold text-sm sm:text-base mb-3 sm:mb-5">
              Contact
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              <li>
                <a
                  href="tel:03111173767"
                  className="flex items-center gap-2 text-white/40 hover:text-[#f7c948] transition-colors text-xs sm:text-sm"
                >
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f7c948]" />
                  0311 117 3767
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/40 text-xs sm:text-sm">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f7c948] mt-0.5 flex-shrink-0" />
                <span>
                  78 Bank Square,
                  <br />
                  Model Town
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/5"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-white/30 text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} <span className="text-[#f7c948]">TOT</span>{" "}
              Restaurant. All rights reserved.
            </p>
            <p className="text-white/30 text-xs sm:text-sm">
              Made by{" "}
              <a
                href="https://ahmad-software-engineer.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f7c948] hover:text-[#fbd85d] transition-colors"
              >
                Syed Ahmad
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

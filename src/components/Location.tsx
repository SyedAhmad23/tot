"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, ExternalLink } from "lucide-react";

export default function Location() {
  return (
    <section
      id="location"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#0a0a0a] to-[#0f3460] relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f7c948_1px,_transparent_1px)] bg-[length:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-green-500 font-semibold text-xs sm:text-sm">
              Now Open
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            Visit <span className="text-[#f7c948]">Us</span>
          </h2>
          <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
            We&apos;re in the heart of Model Town. Come hungry, leave happy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden border border-white/10">
              {/* Map */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a4f8b] to-[#0f3460]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.8!2d74.3234!3d31.4834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI5JzAwLjIiTiA3NMKwMTknMjQuMiJF!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="opacity-80"
                />
              </div>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 to-transparent pointer-events-none" />

              {/* Location pin */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full"
              >
                <MapPin
                  className="w-8 h-8 sm:w-10 sm:h-10 text-[#f7c948] drop-shadow-lg"
                  fill="#f7c948"
                />
              </motion.div>
            </div>

            {/* Get Directions Button */}
            <motion.a
              href="https://maps.google.com/?q=78+Bank+Square+Market+C+Block+Model+Town+Lahore"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-center gap-2 bg-[#f7c948] text-[#0f3460] font-bold py-3 sm:py-4 rounded-lg sm:rounded-xl hover:shadow-[0_0_20px_rgba(247,201,72,0.3)] transition-all duration-300 text-sm sm:text-base"
            >
              <Navigation className="w-4 h-4 sm:w-5 sm:h-5" />
              Get Directions
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </motion.a>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3 sm:space-y-4"
          >
            {/* Address Card */}
            <motion.div
              whileHover={{ y: -3 }}
              className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-5 border border-white/5 hover:border-[#f7c948]/20 transition-all duration-300"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#f7c948]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#f7c948]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base sm:text-lg mb-1">
                    Address
                  </h3>
                  <p className="text-white/50 text-sm sm:text-base leading-relaxed">
                    78 Bank Square Market,
                    <br />
                    C Block, Model Town,
                    <br />
                    Lahore
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              whileHover={{ y: -3 }}
              className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-5 border border-white/5 hover:border-[#f7c948]/20 transition-all duration-300"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#f7c948]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#f7c948]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base sm:text-lg mb-1">
                    Call Us
                  </h3>
                  <a
                    href="tel:03111173767"
                    className="text-[#f7c948] text-lg sm:text-xl font-bold hover:underline"
                  >
                    0311 117 3767
                  </a>
                  <p className="text-white/40 text-xs sm:text-sm mt-1">
                    Tap to call
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Hours Card */}
            <motion.div
              whileHover={{ y: -3 }}
              className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-5 border border-white/5 hover:border-[#f7c948]/20 transition-all duration-300"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#f7c948]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#f7c948]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-base sm:text-lg mb-2 sm:mb-3">
                    Opening Hours
                  </h3>
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-white/50">Mon - Thu</span>
                      <span className="text-white font-medium">
                        12PM - 12AM
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-white/50">Fri - Sun</span>
                      <span className="text-white font-medium">12PM - 1AM</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Order CTA */}
            <motion.a
              href="tel:03111173767"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block w-full text-center py-3 sm:py-4 bg-[#f7c948] text-[#0f3460] font-bold rounded-lg sm:rounded-xl hover:shadow-[0_0_20px_rgba(247,201,72,0.3)] transition-all duration-300 text-sm sm:text-base"
            >
              📞 Order Now - 0311 117 3767
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

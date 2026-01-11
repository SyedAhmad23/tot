"use client";

import { motion } from "framer-motion";
import { ChevronDown, MapPin, Utensils, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background - Clean gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f3460] via-[#1a4f8b] to-[#0f3460]">
        {/* Subtle animated gradient overlay */}
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 30% 40%, rgba(247, 201, 72, 0.15) 0%, transparent 50%)",
          }}
          animate={{
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Subtle floating particles - hidden on mobile */}
        <div className="hidden sm:block">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#f7c948] rounded-full"
              style={{
                left: `${15 + i * 10}%`,
                top: `${20 + (i % 3) * 25}%`,
                opacity: 0.1,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-16 pb-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#f7c948]/10 border border-[#f7c948]/30 backdrop-blur-sm rounded-full px-3 sm:px-5 py-2 mb-6 sm:mb-8"
        >
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#f7c948] rounded-full animate-pulse" />
          <span className="text-[#f7c948] text-xs sm:text-sm font-semibold tracking-wide">
            Now Open in Model Town
          </span>
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mb-4 sm:mb-6"
        >
          <h1 className="text-7xl sm:text-[100px] md:text-[130px] lg:text-[150px] font-black tracking-tight leading-none">
            <span className="text-white">T</span>
            <motion.span
              className="text-[#f7c948] inline-block"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              O
            </motion.span>
            <span className="text-white">T</span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#f7c948] mb-3 sm:mb-4"
        >
          Taste Of Tomorrow
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-sm sm:text-base md:text-lg text-white/70 mb-8 sm:mb-12 max-w-md sm:max-w-xl mx-auto leading-relaxed px-2"
        >
          Premium smashed burgers, crispy sandos, and bold flavors that redefine
          street food.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
        >
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-[#f7c948] text-[#0f3460] font-bold text-base sm:text-lg rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(247,201,72,0.4)] flex items-center justify-center gap-2"
          >
            <Utensils className="w-4 h-4 sm:w-5 sm:h-5" />
            View Menu
          </motion.a>

          <motion.a
            href="#location"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold text-base sm:text-lg rounded-full hover:bg-white/20 hover:border-[#f7c948]/50 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
            Visit Us
          </motion.a>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-10 sm:mt-16 space-y-2 sm:space-y-3"
        >
          <div className="flex items-center justify-center gap-2 text-white/60 px-4">
            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-[#f7c948] flex-shrink-0" />
            <span className="text-xs sm:text-sm">
              78 Bank Square Market, C Block, Model Town
            </span>
          </div>
          <a
            href="tel:03111173767"
            className="inline-flex items-center gap-2 text-[#f7c948] font-semibold text-sm sm:text-base hover:text-[#fbd85d] transition-colors"
          >
            <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
            0311 117 3767
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#menu"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-white/40 cursor-pointer hover:text-[#f7c948] transition-colors"
        >
          <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8" />
        </motion.a>
      </motion.div>

      {/* Subtle decorative elements - hidden on mobile */}
      <div className="hidden sm:block absolute top-1/4 left-10 w-32 h-32 bg-[#f7c948]/5 rounded-full blur-3xl" />
      <div className="hidden sm:block absolute bottom-1/4 right-10 w-40 h-40 bg-[#f7c948]/5 rounded-full blur-3xl" />
    </section>
  );
}

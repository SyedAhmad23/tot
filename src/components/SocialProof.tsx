"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Instagram, Heart, MessageCircle } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    emoji: "🍔",
    likes: "2.4k",
    comments: 45,
    caption: "The Real TOT hits different",
  },
  {
    id: 2,
    emoji: "🍟",
    likes: "1.8k",
    comments: 32,
    caption: "Loaded fries loaded with flavor",
  },
  {
    id: 3,
    emoji: "🥤",
    likes: "2.1k",
    comments: 28,
    caption: "Blue Voltage vibes",
  },
  {
    id: 4,
    emoji: "🍗",
    likes: "3.2k",
    comments: 67,
    caption: "Crispy perfection",
  },
  {
    id: 5,
    emoji: "🥪",
    likes: "1.9k",
    comments: 41,
    caption: "Sando goals achieved",
  },
  {
    id: 6,
    emoji: "🧁",
    likes: "2.7k",
    comments: 53,
    caption: "Lotus Bar dreams",
  },
];

export default function SocialProof() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-24 bg-gradient-to-b from-[#0f3460] to-[#0a0a0a] relative overflow-hidden"
    >
      {/* Subtle background */}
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
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6"
          >
            <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-500" />
            <span className="text-white font-semibold text-xs sm:text-sm">
              @totpakistan
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            <span className="text-[#f7c948]">#TOT</span>ally Trending
          </h2>
          <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
            Loved by foodies. Powered by passion.
          </p>
        </motion.div>

        {/* Gallery - Grid on mobile, rows on desktop */}
        <div className="space-y-3 sm:space-y-4">
          {/* Mobile: 2-column grid */}
          <div className="grid grid-cols-2 gap-3 sm:hidden">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative aspect-square"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a4f8b]/50 to-[#0f3460]/50 backdrop-blur-sm rounded-lg overflow-hidden border border-white/5">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f7c948_1px,_transparent_1px)] bg-[length:12px_12px]" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl">{image.emoji}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                    <div className="flex items-center gap-2 text-white text-[10px]">
                      <div className="flex items-center gap-0.5">
                        <Heart className="w-3 h-3 fill-red-500 text-red-500" />
                        <span>{image.likes}</span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        <MessageCircle className="w-3 h-3" />
                        <span>{image.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop: Parallax rows */}
          <div className="hidden sm:block space-y-4 overflow-hidden">
            {/* Row 1 */}
            <motion.div style={{ x: x1 }} className="flex gap-4 justify-center">
              {galleryImages.slice(0, 3).map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative w-48 md:w-56 h-48 md:h-56 flex-shrink-0"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1a4f8b]/50 to-[#0f3460]/50 backdrop-blur-sm rounded-xl overflow-hidden border border-white/5 group-hover:border-[#f7c948]/30 transition-all duration-300">
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f7c948_1px,_transparent_1px)] bg-[length:15px_15px]" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span
                        className="text-5xl md:text-6xl"
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {image.emoji}
                      </motion.span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-1 text-white text-sm">
                            <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                            <span>{image.likes}</span>
                          </div>
                          <div className="flex items-center gap-1 text-white text-sm">
                            <MessageCircle className="w-4 h-4" />
                            <span>{image.comments}</span>
                          </div>
                        </div>
                        <p className="text-white/70 text-xs">{image.caption}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Row 2 */}
            <motion.div style={{ x: x2 }} className="flex gap-4 justify-center">
              {galleryImages.slice(3, 6).map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index + 3) * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative w-48 md:w-56 h-48 md:h-56 flex-shrink-0"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1a4f8b]/50 to-[#0f3460]/50 backdrop-blur-sm rounded-xl overflow-hidden border border-white/5 group-hover:border-[#f7c948]/30 transition-all duration-300">
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f7c948_1px,_transparent_1px)] bg-[length:15px_15px]" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span
                        className="text-5xl md:text-6xl"
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {image.emoji}
                      </motion.span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-1 text-white text-sm">
                            <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                            <span>{image.likes}</span>
                          </div>
                          <div className="flex items-center gap-1 text-white text-sm">
                            <MessageCircle className="w-4 h-4" />
                            <span>{image.comments}</span>
                          </div>
                        </div>
                        <p className="text-white/70 text-xs">{image.caption}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10 sm:mt-16"
        >
          <motion.a
            href="https://www.instagram.com/totpakistan/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-sm sm:text-base rounded-full hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300"
          >
            <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
            Follow @totpakistan
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

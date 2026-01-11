"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Heart, Award } from "lucide-react";

export default function BrandStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-24 bg-[#f7c948] relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#0f3460_2px,_transparent_2px)] bg-[length:30px_30px]" />
      </div>

      {/* Decorative elements - hidden on mobile */}
      <motion.div
        style={{ y }}
        className="hidden sm:block absolute top-0 right-0 w-1/2 h-full"
      >
        <div className="absolute top-20 right-20 w-48 h-48 bg-[#0f3460]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-40 w-32 h-32 bg-[#0f3460]/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          {/* Left: Story Content */}
          <motion.div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4 sm:space-y-6"
            >
              <motion.div
                custom={0}
                variants={textVariants}
                className="inline-flex items-center gap-2 bg-[#0f3460] rounded-full px-3 sm:px-4 py-1.5 sm:py-2"
              >
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f7c948]" />
                <span className="text-[#f7c948] font-semibold text-xs sm:text-sm">
                  Our Story
                </span>
              </motion.div>

              <motion.h2
                custom={1}
                variants={textVariants}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0f3460] leading-tight"
              >
                Born From{" "}
                <span className="text-white drop-shadow-[2px_2px_0_#0f3460]">
                  Passion
                </span>
                ,<br />
                Built For{" "}
                <span className="text-white drop-shadow-[2px_2px_0_#0f3460]">
                  Foodies
                </span>
              </motion.h2>

              <motion.p
                custom={2}
                variants={textVariants}
                className="text-[#0f3460]/70 text-sm sm:text-base md:text-lg leading-relaxed"
              >
                TOT isn&apos;t just a restaurant—it&apos;s a movement. Founded
                with a vision to bring premium street food culture to Model
                Town, we&apos;ve crafted every recipe to deliver an
                unforgettable experience.
              </motion.p>

              <motion.p
                custom={3}
                variants={textVariants}
                className="text-[#0f3460]/70 text-sm sm:text-base md:text-lg leading-relaxed"
              >
                Our smashed burgers aren&apos;t just food; they&apos;re art. Our
                sandos aren&apos;t just sandwiches; they&apos;re statements.
                Every ingredient is sourced with care, every dish is made with
                love.
              </motion.p>

              <motion.div
                custom={4}
                variants={textVariants}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4"
              >
                <div className="flex items-center gap-3 bg-white/50 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0f3460] rounded-lg flex items-center justify-center">
                    <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-[#f7c948]" />
                  </div>
                  <div>
                    <p className="text-[#0f3460] font-bold text-sm sm:text-base">
                      Made with Love
                    </p>
                    <p className="text-[#0f3460]/50 text-xs sm:text-sm">
                      Every single dish
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/50 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0f3460] rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#f7c948]" />
                  </div>
                  <div>
                    <p className="text-[#0f3460] font-bold text-sm sm:text-base">
                      Premium Quality
                    </p>
                    <p className="text-[#0f3460]/50 text-xs sm:text-sm">
                      Australian beef
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative order-1 lg:order-2"
          >
            {/* Main visual card */}
            <div className="relative aspect-square max-w-xs sm:max-w-md mx-auto">
              {/* Card */}
              <div className="relative h-full bg-gradient-to-br from-[#1a4f8b] to-[#0f3460] rounded-2xl sm:rounded-3xl border border-white/20 overflow-hidden shadow-2xl">
                {/* Subtle pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f7c948_1px,_transparent_1px)] bg-[length:15px_15px]" />
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col items-center justify-center p-6 sm:p-8 text-center">
                  {/* Rotating circles - smaller on mobile */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute w-40 sm:w-56 h-40 sm:h-56 border border-[#f7c948]/10 rounded-full"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 25,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute w-28 sm:w-40 h-28 sm:h-40 border border-[#f7c948]/20 rounded-full"
                  />

                  {/* Animated emoji */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-6xl sm:text-8xl mb-4 sm:mb-6"
                  >
                    🍔
                  </motion.div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    <span className="text-[#f7c948]">TOT</span>ally
                  </h3>
                  <p className="text-lg sm:text-xl font-bold text-[#f7c948]">
                    Tasty!
                  </p>

                  {/* Stats */}
                  <div className="mt-6 sm:mt-8 flex items-center gap-4 sm:gap-6">
                    <div className="text-center">
                      <p className="text-xl sm:text-2xl font-bold text-[#f7c948]">
                        50+
                      </p>
                      <p className="text-white/50 text-[10px] sm:text-xs">
                        Menu Items
                      </p>
                    </div>
                    <div className="w-px h-8 sm:h-10 bg-white/10" />
                    <div className="text-center">
                      <p className="text-xl sm:text-2xl font-bold text-[#f7c948]">
                        100%
                      </p>
                      <p className="text-white/50 text-[10px] sm:text-xs">
                        Fresh Daily
                      </p>
                    </div>
                  </div>

                  {/* YUM badge */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 bg-white rounded-full px-3 sm:px-4 py-1.5 sm:py-2 shadow-lg"
                  >
                    <span className="text-[#0f3460] font-bold text-sm sm:text-base">
                      YUM!
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Floating food elements - smaller on mobile */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 text-3xl sm:text-5xl"
            >
              🍟
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute -bottom-1 -left-1 sm:-bottom-2 sm:-left-2 text-3xl sm:text-5xl"
            >
              🥤
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

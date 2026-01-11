"use client";

import { motion } from "framer-motion";
import {
  Beef,
  Sparkles,
  TrendingUp,
  MapPin,
  ChefHat,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Beef,
    title: "Premium Ingredients",
    description:
      "100% Australian beef, fresh produce, and premium sauces crafted in-house daily.",
  },
  {
    icon: Sparkles,
    title: "Unique Flavors",
    description:
      "Signature recipes you won't find anywhere else. Each dish is a flavor explosion.",
  },
  {
    icon: TrendingUp,
    title: "Trend-Driven Menu",
    description:
      "Always evolving, always exciting. We bring global food trends to Lahore.",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Heart of Model Town. Easy to find, impossible to forget.",
  },
  {
    icon: ChefHat,
    title: "Expert Craftsmanship",
    description:
      "Our chefs don't just cook—they create. Every burger is smashed to perfection.",
  },
  {
    icon: Clock,
    title: "Fresh & Fast",
    description:
      "Made fresh on order. Quick service without compromising on quality.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function WhyTOT() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-[#0f3460] to-[#0a0a0a] relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f7c948_1px,_transparent_1px)] bg-[length:40px_40px]" />
      </div>

      {/* Decorative blur - hidden on mobile */}
      <div className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f7c948]/3 rounded-full blur-3xl" />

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
            className="inline-flex items-center gap-2 bg-[#f7c948]/10 border border-[#f7c948]/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6"
          >
            <span className="text-[#f7c948] font-semibold text-xs sm:text-sm">
              What Sets Us Apart
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            Why <span className="text-[#f7c948]">TOT</span>?
          </h2>
          <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
            We&apos;re not just another burger joint. Here&apos;s what makes
            every visit special.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/5 hover:border-[#f7c948]/20 transition-all duration-300 h-full">
                {/* Icon */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#f7c948]/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-[#f7c948]/15 transition-colors">
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#f7c948]" />
                </div>

                {/* Content */}
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-[#f7c948] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10 sm:mt-16"
        >
          <p className="text-white/40 text-sm sm:text-base md:text-lg mb-4 sm:mb-6 px-4">
            Ready to experience the <span className="text-[#f7c948]">TOT</span>{" "}
            difference?
          </p>
          <motion.a
            href="#location"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-[#f7c948] text-[#0f3460] font-bold text-sm sm:text-base rounded-full hover:shadow-[0_0_30px_rgba(247,201,72,0.3)] transition-all duration-300"
          >
            <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
            Find Us in Model Town
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

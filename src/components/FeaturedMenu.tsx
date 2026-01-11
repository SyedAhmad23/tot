"use client";

import { motion } from "framer-motion";
import { featuredItems, categoryEmojis } from "@/data/menu";
import { formatPrice } from "@/lib/utils";
import { Flame, Star, ArrowDown } from "lucide-react";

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

const itemVariants = {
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

export default function FeaturedMenu() {
  return (
    <section
      id="menu"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#0a0a0a] via-[#0f1a2e] to-[#0f3460] relative overflow-hidden"
    >
      {/* Subtle background decoration */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f7c948_1px,_transparent_1px)] bg-[length:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#f7c948]/10 border border-[#f7c948]/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6"
          >
            <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f7c948]" />
            <span className="text-[#f7c948] text-xs sm:text-sm font-semibold">
              Best Sellers
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            Featured <span className="text-[#f7c948]">Menu</span>
          </h2>
          <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
            Hand-picked favorites crafted with premium ingredients
          </p>
        </motion.div>

        {/* Menu Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {featuredItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative bg-gradient-to-br from-[#1a3a5c]/80 to-[#0f2744]/80 backdrop-blur-sm rounded-xl sm:rounded-2xl overflow-hidden border border-white/5 hover:border-[#f7c948]/30 transition-all duration-500"
            >
              {/* Image Area */}
              <div className="relative h-36 sm:h-44 bg-gradient-to-br from-[#1a4f8b]/50 to-[#0f3460]/50 overflow-hidden">
                {/* Subtle pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f7c948_1px,_transparent_1px)] bg-[length:20px_20px]" />
                </div>

                {/* Food emoji placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    className="text-5xl sm:text-7xl opacity-90"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {categoryEmojis[item.category] || "🍽️"}
                  </motion.span>
                </div>

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2744] via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500" />

                {/* Badge */}
                {item.badge && (
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-[#f7c948] text-[#0f3460] text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full flex items-center gap-1">
                    <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    {item.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5">
                <h3 className="text-base sm:text-lg font-bold text-white mb-1 group-hover:text-[#f7c948] transition-colors">
                  {item.name}
                </h3>

                <p className="text-white/40 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-lg sm:text-xl font-bold text-[#f7c948]">
                    {formatPrice(item.price)}
                  </span>
                  {item.priceDouble && (
                    <span className="text-white/30 text-[10px] sm:text-xs">
                      Double: {formatPrice(item.priceDouble)}
                    </span>
                  )}
                </div>

                {/* Category tag */}
                <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-white/5">
                  <span className="text-[10px] sm:text-xs text-white/30 uppercase tracking-wider">
                    {item.category.replace("-", " ")}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View Full Menu CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10 sm:mt-16"
        >
          <motion.a
            href="#full-menu"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center cursor-pointer gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-[#f7c948] text-[#0f3460] font-bold text-sm sm:text-base rounded-full hover:shadow-[0_0_30px_rgba(247,201,72,0.3)] transition-all duration-300"
          >
            View Full Menu
            <ArrowDown className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

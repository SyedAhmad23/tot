"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuData, mealDeals, upgradeOptions } from "@/data/menu";
import { formatPrice } from "@/lib/utils";
import { Star, Sparkles } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

export default function FullMenu() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredCategories =
    activeCategory === "all"
      ? menuData
      : menuData.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="full-menu"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#0f3460] via-[#1a4f8b] to-[#0f3460] relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f7c948_1px,_transparent_1px)] bg-[length:30px_30px]" />
      </div>

      {/* Decorative blurs - hidden on mobile */}
      <div className="hidden sm:block absolute top-20 left-10 w-64 h-64 bg-[#f7c948]/5 rounded-full blur-3xl" />
      <div className="hidden sm:block absolute bottom-20 right-10 w-80 h-80 bg-[#f7c948]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#f7c948] rounded-full px-4 py-1.5 sm:px-5 sm:py-2 mb-4 sm:mb-6"
          >
            <span className="text-[#0f3460] font-bold text-xs sm:text-sm">
              FULL MENU
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            Complete <span className="text-[#f7c948]">Menu</span>
          </h2>
          <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
            Explore everything TOT has to offer
          </p>
        </motion.div>

        {/* Category Filter - Scrollable on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-8 sm:mb-12 -mx-4 px-4"
        >
          <div className="flex sm:flex-wrap sm:justify-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveCategory("all")}
              className={`flex-shrink-0 px-4 cursor-pointer py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-[#f7c948] text-[#0f3460]"
                  : "bg-white/5 text-white/70 border border-white/10"
              }`}
            >
              All
            </motion.button>
            {menuData.map((category) => (
              <motion.button
                key={category.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveCategory(category.id)}
                className={`flex-shrink-0 px-3 sm:px-4 cursor-pointer py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 whitespace-nowrap ${
                  activeCategory === category.id
                    ? "bg-[#f7c948] text-[#0f3460]"
                    : "bg-white/5 text-white/70 border border-white/10"
                }`}
              >
                <span className="mr-1">{category.icon}</span>
                <span className="hidden sm:inline">{category.name}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Menu Categories */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-10 sm:space-y-12"
          >
            {filteredCategories.map((category) => (
              <div key={category.id} className="scroll-mt-24" id={category.id}>
                {/* Category Header */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#f7c948]/10 border border-[#f7c948]/20 rounded-lg sm:rounded-xl flex items-center justify-center text-xl sm:text-2xl">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
                      {category.name}
                    </h3>
                    <p className="text-white/40 text-xs sm:text-sm">
                      {category.items.length} items
                    </p>
                  </div>
                </motion.div>

                {/* Items Grid */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
                >
                  {category.items.map((item) => (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      className="group relative bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl overflow-hidden border border-white/5 hover:border-[#f7c948]/30 hover:bg-white/[0.07] transition-all duration-300"
                    >
                      <div className="p-3 sm:p-4">
                        <div className="flex items-start justify-between gap-2 sm:gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 sm:gap-2 mb-1 flex-wrap">
                              <h4 className="text-sm sm:text-base font-semibold text-white group-hover:text-[#f7c948] transition-colors">
                                {item.name}
                              </h4>
                              {item.badge && (
                                <span className="flex-shrink-0 px-1.5 sm:px-2 py-0.5 bg-[#f7c948]/10 text-[#f7c948] text-[9px] sm:text-[10px] font-bold rounded-full flex items-center gap-0.5">
                                  <Star className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            {item.variant && (
                              <span className="text-[#f7c948]/60 text-[10px] sm:text-xs">
                                ({item.variant})
                              </span>
                            )}
                            <p className="text-white/40 text-[10px] sm:text-xs mt-1 line-clamp-2 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-base sm:text-lg font-bold text-[#f7c948]">
                              {formatPrice(item.price)}
                            </p>
                            {item.priceDouble && (
                              <p className="text-white/30 text-[9px] sm:text-[10px]">
                                Double: {formatPrice(item.priceDouble)}
                              </p>
                            )}
                            {item.priceLarge && (
                              <p className="text-white/30 text-[9px] sm:text-[10px]">
                                Large: {formatPrice(item.priceLarge)}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Meal Deals Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16"
        >
          <div className="bg-gradient-to-r from-[#f7c948] to-[#fbd85d] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#0f3460_2px,_transparent_2px)] bg-[length:20px_20px]" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f3460]" />
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0f3460]">
                  Make It A Meal
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                {mealDeals.map((deal) => (
                  <div
                    key={deal.id}
                    className="bg-white/30 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-[#0f3460]/10"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl sm:text-2xl">{deal.icon}</span>
                        <h4 className="text-sm sm:text-base md:text-lg font-bold text-[#0f3460] mt-1">
                          {deal.description}
                        </h4>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] sm:text-xs text-[#0f3460]/60">
                          Add only
                        </p>
                        <p className="text-lg sm:text-xl md:text-2xl font-bold text-[#0f3460]">
                          {formatPrice(deal.price)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 sm:p-4">
                <p className="text-[#0f3460] font-semibold text-xs sm:text-sm mb-2">
                  Upgrade your fries for Rs. 100:
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {upgradeOptions.map((option) => (
                    <span
                      key={option.name}
                      className="px-2 sm:px-3 py-1 bg-[#0f3460] text-white rounded-full text-[10px] sm:text-xs font-medium"
                    >
                      {option.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

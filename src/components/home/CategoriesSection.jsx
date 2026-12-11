"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Pizza, Leaf, Drumstick, Sparkles, UtensilsCrossed, CupSoda } from "lucide-react";

export const PIZZA_CATEGORIES = [
  {
    name: "Classic Pizzas",
    description: "Timeless Margherita, Pepperoni & New York cheese favorites",
    icon: Pizza,
  },
  {
    name: "Vegetarian Pizzas",
    description: "Garden-fresh bell peppers, olives, mushrooms & pesto",
    icon: Leaf,
  },
  {
    name: "Meat Lovers",
    description: "Loaded with smoked beef, pepperoni, sausage & grilled chicken",
    icon: Drumstick,
  },
  {
    name: "Specialty/Gourmet Pizzas",
    description: "Chef-crafted truffle, four-cheese & wood-fired signature pies",
    icon: Sparkles,
  },
  {
    name: "Sides & Appetizers",
    description: "Garlic knots, cheesy breadsticks, buffalo wings & dips",
    icon: UtensilsCrossed,
  },
  {
    name: "Beverages & Desserts",
    description: "Chilled sodas, iced teas, lava cakes & tiramisu",
    icon: CupSoda,
  },
];

const CategoriesSection = () => {
  return (
    <section className="py-16 bg-orange-100/60 dark:bg-stone-900/60 border-y border-orange-200/70 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-orange-400">
            Craving Something Specific?
          </p>
          <h2 className="text-3xl font-extrabold text-stone-900 dark:text-stone-100">
            Explore Pizza Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PIZZA_CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <Link
                  href={`/menu?category=${encodeURIComponent(cat.name)}`}
                  className="h-full flex items-start gap-4 p-6 rounded-2xl border border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-red-500 hover:shadow-md transition-all"
                >
                  <div className="p-3 rounded-xl bg-red-100 dark:bg-red-950 text-red-600 dark:text-orange-400 shrink-0">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-stone-900 dark:text-stone-100">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
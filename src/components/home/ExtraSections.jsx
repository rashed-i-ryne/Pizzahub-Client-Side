"use client";

import { motion } from "motion/react";
import { ShieldCheck, Clock, Award, Search, CalendarCheck, Truck } from "lucide-react";

const ExtraSections = () => {
  const benefits = [
    {
      title: "Verified Local Pizzerias",
      description:
        "Every menu item is reviewed and approved by our quality team before going live.",
      icon: ShieldCheck,
    },
    {
      title: "Scheduled Delivery Dates",
      description:
        "Order ahead for game nights, office lunches, or weekend family gatherings.",
      icon: Clock,
    },
    {
      title: "Premium Featured Kitchens",
      description:
        "Top-tier partner restaurants earn Premium placement for consistent craft and speed.",
      icon: Award,
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Browse & Filter Menu",
      description:
        "Search by pizza name, filter by neighborhood or category, and compare prices.",
      icon: Search,
    },
    {
      step: "02",
      title: "Schedule Your Order",
      description:
        "Pick your preferred delivery date, enter your address, and add special crust notes.",
      icon: CalendarCheck,
    },
    {
      step: "03",
      title: "Track Oven-to-Door Status",
      description:
        "Follow real-time vendor acceptance and delivery progress right from your dashboard.",
      icon: Truck,
    },
  ];

  return (
    <>
      {/* Extra Section 1: Why Choose PizzaHub? (Required) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
            Built for Pizza Lovers
          </p>
          <h2 className="text-3xl font-extrabold text-stone-900 dark:text-stone-100">
            Why Choose PizzaHub?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                whileHover={{ y: -4 }}
                className="h-full p-6 rounded-2xl border border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-sm space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-stone-800 text-red-600 dark:text-orange-400 flex items-center justify-center">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Extra Section 2: How PizzaHub Works */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Simple 3-Step Ordering
            </p>
            <h2 className="text-3xl font-extrabold">How PizzaHub Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="h-full p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-amber-300">{s.step}</span>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="text-sm text-orange-100 leading-relaxed">{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default ExtraSections;
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Flame, ArrowRight, Store } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-700 via-red-600 to-orange-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
            <Flame className="h-4 w-4 text-amber-300" />
            Wood-Fired &amp; Oven-Fresh
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Hot &amp; Fresh Pizza Delivered to Your Door
          </h1>

          <p className="text-base sm:text-lg text-orange-100 max-w-xl leading-relaxed">
            Discover top-rated neighborhood pizzerias, customize your delivery
            date, and track every slice from oven to doorstep in real time.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href="/menu">
              <Button
                size="lg"
                className="bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold shadow-lg"
              >
                Explore Pizza Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button
                size="lg"
                variant="outline"
                className="border-white/70 bg-transparent text-white hover:bg-white/15 font-semibold"
              >
                <Store className="mr-2 h-4 w-4" />
                Partner as a Vendor
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
            <Image
              src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=80"
              alt="Freshly baked pepperoni and basil pizza"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroBanner;
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { axiosPublic } from "@/lib/axiosSecure";
import PizzaCard from "@/components/shared/PizzaCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const FeaturedMenuSection = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await axiosPublic.get("/menu");
        setItems(res.data.slice(0, 6));
      } catch (error) {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
            Fresh Out of the Oven
          </p>
          <h2 className="text-3xl font-extrabold text-stone-900 dark:text-stone-100">
            Featured Menu Items
          </h2>
        </div>

        <Link href="/menu">
          <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-stone-900 font-semibold">
            View Full Menu
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="space-y-3">
              <Skeleton className="aspect-[4/3] w-full rounded-xl" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-orange-300 dark:border-stone-800 p-12 text-center space-y-2">
          <h3 className="text-lg font-bold">No approved pizzas published yet</h3>
          <p className="text-sm text-stone-500">
            Log in as a Vendor to add items and approve them from the Admin Dashboard.
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((item) => (
            <PizzaCard key={item._id} item={item} />
          ))}
        </motion.div>
      )}
    </section>
  );
};

export default FeaturedMenuSection;
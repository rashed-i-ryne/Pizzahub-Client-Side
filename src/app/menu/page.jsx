"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, MapPin, RotateCcw } from "lucide-react";
import { axiosPublic } from "@/lib/axiosSecure";
import PizzaCard from "@/components/shared/PizzaCard";
import { PIZZA_CATEGORIES } from "@/components/home/CategoriesSection";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const BrowseMenuContent = ({ initialCategory }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    const fetchMenuItems = async () => {
      setLoading(true);
      try {
        const params = {};
        if (search.trim()) params.search = search.trim();
        if (category && category !== "all") params.category = category;
        if (location.trim()) params.location = location.trim();
        if (sort !== "featured") params.sort = sort;

        const res = await axiosPublic.get("/menu", { params });
        setItems(res.data);
      } catch (error) {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchMenuItems, 250);
    return () => clearTimeout(timer);
  }, [search, category, location, sort]);

  const handleResetFilters = () => {
    setSearch("");
    setCategory("all");
    setLocation("");
    setSort("featured");
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100">
          Browse Pizza Menu
        </h1>
        <p className="text-stone-600 dark:text-stone-400">
          Filter by category, area, or price to find your next favorite slice.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-2xl border border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-sm">
        <div className="relative lg:col-span-2">
          <Search className="h-4 w-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            placeholder="Search pizza by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger>
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {PIZZA_CATEGORIES.map((cat) => (
              <SelectItem key={cat.name} value={cat.name}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="relative">
          <MapPin className="h-4 w-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            placeholder="Location / City..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger>
            <SelectValue placeholder="Sort by Price" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured First</SelectItem>
            <SelectItem value="price_asc">Price: Low to High</SelectItem>
            <SelectItem value="price_desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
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
        <div className="rounded-2xl border border-dashed border-orange-300 dark:border-stone-800 p-14 text-center space-y-4">
          <h3 className="text-xl font-bold">No pizzas found</h3>
          <p className="text-sm text-stone-500 max-w-md mx-auto">
            No approved menu items matched your current search or filter settings.
          </p>
          <Button onClick={handleResetFilters} variant="outline">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <PizzaCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </main>
  );
};

const BrowseMenuWrapper = () => {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  return <BrowseMenuContent key={initialCategory} initialCategory={initialCategory} />;
};

const BrowseMenuPage = () => {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto p-8 text-center text-stone-500">
          Loading menu...
        </div>
      }
    >
      <BrowseMenuWrapper />
    </Suspense>
  );
};

export default BrowseMenuPage;
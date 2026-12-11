"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { MapPin, Store, Crown, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const PizzaCard = ({ item }) => {
  const router = useRouter();
  const { data: session } = useSession();

  const isPremiumVendor = item?.vendor?.subscriptionPlan === "premium";
  const imageUrl =
    item?.images?.[0] ||
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80";

  const handleViewDetails = () => {
    if (!session) {
      toast.info("Please sign in to view item details and place an order.");
      router.push("/sign-in");
      return;
    }
    router.push(`/menu/${item._id}`);
  };

  return (
    <Card className="h-full flex flex-col overflow-hidden border-orange-200/80 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-sm hover:shadow-lg transition-all duration-200">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-orange-100 dark:bg-stone-800">
        <Image
          src={imageUrl}
          alt={item.itemName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
        <Badge className="absolute top-3 left-3 bg-red-600 hover:bg-red-600 text-white shadow">
          {item.category}
        </Badge>
        {isPremiumVendor && (
          <Badge className="absolute top-3 right-3 bg-amber-500 hover:bg-amber-500 text-stone-950 font-bold shadow flex items-center gap-1">
            <Crown className="h-3.5 w-3.5" />
            Premium
          </Badge>
        )}
      </div>

      <CardContent className="flex-1 p-5 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 line-clamp-1">
              {item.itemName}
            </h3>
            <span className="text-lg font-extrabold text-red-600 dark:text-orange-400 shrink-0">
              ${Number(item.price).toFixed(2)}
            </span>
          </div>
          <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-2">
            {item.description}
          </p>
        </div>

        <div className="pt-2 border-t border-orange-100 dark:border-stone-800 space-y-1 text-xs text-stone-600 dark:text-stone-400">
          <div className="flex items-center gap-1.5">
            <Store className="h-3.5 w-3.5 text-orange-500 shrink-0" />
            <span className="truncate font-medium">
              {item.vendor?.businessName || item.vendor?.name || "Local Pizzeria"}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-red-600 shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button
          onClick={handleViewDetails}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold"
        >
          View Details
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PizzaCard;
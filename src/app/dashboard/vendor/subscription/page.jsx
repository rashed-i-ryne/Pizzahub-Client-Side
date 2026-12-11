"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Crown, Check } from "lucide-react";
import { axiosSecure } from "@/lib/axiosSecure";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const VendorSubscriptionPage = () => {
  const [profile, setProfile] = useState(null);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await axiosSecure.get("/users/me");
        setProfile(res.data);
      } catch (err) {
        toast.error("Failed to load subscription details");
      }
    };
    loadProfile();
  }, []);

  const handleUpgradeToPremium = async () => {
    setRedirecting(true);
    try {
      const res = await axiosSecure.post("/stripe/create-checkout-session");
      if (res.data?.url) {
        window.location.href = res.data.url;
      } else {
        throw new Error("Stripe Checkout URL not returned");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to start Stripe Checkout");
      setRedirecting(false);
    }
  };

  const isPremium = profile?.subscriptionPlan === "premium";

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Vendor Subscription</h1>
          <p className="text-sm text-stone-500">
            Upgrade to unlock unlimited menu items and featured homepage placement.
          </p>
        </div>
        <Badge className={isPremium ? "bg-amber-500 text-stone-950 font-bold" : "bg-stone-600 text-white"}>
          Current Plan: {(profile?.subscriptionPlan || "free").toUpperCase()}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Free Plan */}
        <Card className="border-orange-200 dark:border-stone-800 flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Free Plan</span>
              <span className="text-2xl font-black">$0/mo</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600" />
              Maximum 3 active menu items
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600" />
              Basic vendor dashboard
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600" />
              Customer order management
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" disabled className="w-full">
              {isPremium ? "Included" : "Active Plan"}
            </Button>
          </CardFooter>
        </Card>

        {/* Premium Plan */}
        <Card className="border-amber-400 dark:border-amber-600 shadow-md flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-amber-600 dark:text-amber-400">
              <span className="flex items-center gap-2">
                <Crown className="h-5 w-5" />
                Premium Plan
              </span>
              <span className="text-2xl font-black">$19.99/mo</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600" />
              Unlimited active menu items
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600" />
              &ldquo;Premium&rdquo; vendor badge on all cards
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600" />
              Featured menu placement on homepage
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600" />
              All Free plan features included
            </p>
          </CardContent>
          <CardFooter>
            <Button
              disabled={isPremium || redirecting}
              onClick={handleUpgradeToPremium}
              className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold"
            >
              <Crown className="mr-2 h-4 w-4" />
              {isPremium
                ? "Premium Active"
                : redirecting
                ? "Redirecting to Stripe..."
                : "Upgrade to Premium"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default VendorSubscriptionPage;
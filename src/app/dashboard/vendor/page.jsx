"use client";

import { useEffect, useState } from "react";
import { Pizza, CheckCircle2, Clock, ShoppingBag, Crown } from "lucide-react";
import { axiosSecure } from "@/lib/axiosSecure";
import DashboardChart from "@/components/shared/DashboardChart";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const VendorOverviewPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await axiosSecure.get("/dashboard/stats");
        setStats(res.data);
      } catch (err) {
        setStats({
          totalMenuItems: 0,
          activeMenuItems: 0,
          pendingOrders: 0,
          acceptedOrders: 0,
          subscriptionPlan: "free",
        });
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading || !stats) {
    return <Skeleton className="h-80 w-full rounded-2xl" />;
  }

  const cards = [
    { label: "Total Menu Items", value: stats.totalMenuItems, icon: Pizza, color: "text-red-600" },
    { label: "Active Items", value: stats.activeMenuItems, icon: CheckCircle2, color: "text-green-600" },
    { label: "Pending Orders", value: stats.pendingOrders, icon: Clock, color: "text-amber-500" },
    { label: "Accepted Orders", value: stats.acceptedOrders, icon: ShoppingBag, color: "text-orange-500" },
    {
      label: "Current Plan",
      value: (stats.subscriptionPlan || "free").toUpperCase(),
      icon: Crown,
      color: "text-amber-500",
    },
  ];

  const chartData = [
    { name: "Total Items", value: stats.totalMenuItems },
    { name: "Active Items", value: stats.activeMenuItems },
    { name: "Pending Orders", value: stats.pendingOrders },
    { name: "Accepted Orders", value: stats.acceptedOrders },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Vendor Overview</h1>
        <p className="text-sm text-stone-500">
          Monitor your menu items, incoming orders, and subscription tier.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.label} className="border-orange-200/80 dark:border-stone-800">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-stone-500">{c.label}</p>
                  <p className="text-2xl font-black mt-1">{c.value}</p>
                </div>
                <Icon className={`h-7 w-7 ${c.color}`} />
              </CardContent>
            </Card>
          );
        })}
      </div>

      <DashboardChart title="Kitchen Performance Summary" data={chartData} />
    </div>
  );
};

export default VendorOverviewPage;
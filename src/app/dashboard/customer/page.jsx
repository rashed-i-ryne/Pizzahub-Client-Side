"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, Clock, CheckCircle2, XCircle } from "lucide-react";
import { axiosSecure } from "@/lib/axiosSecure";
import DashboardChart from "@/components/shared/DashboardChart";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const CustomerOverviewPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await axiosSecure.get("/dashboard/stats");
        setStats(res.data);
      } catch (err) {
        setStats({ totalOrders: 0, pendingOrders: 0, acceptedOrders: 0, rejectedOrders: 0 });
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading || !stats) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    );
  }

  const statCards = [
    { label: "Total Orders", value: stats.totalOrders, icon: ShoppingBag, color: "text-red-600" },
    { label: "Pending Orders", value: stats.pendingOrders, icon: Clock, color: "text-amber-500" },
    { label: "Accepted Orders", value: stats.acceptedOrders, icon: CheckCircle2, color: "text-green-600" },
    { label: "Rejected Orders", value: stats.rejectedOrders, icon: XCircle, color: "text-stone-500" },
  ];

  const chartData = [
    { name: "Total", value: stats.totalOrders },
    { name: "Pending", value: stats.pendingOrders },
    { name: "Accepted", value: stats.acceptedOrders },
    { name: "Rejected", value: stats.rejectedOrders },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-stone-100">
          Customer Overview
        </h1>
        <p className="text-sm text-stone-500">
          Track your pizza orders and delivery status at a glance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.label} className="border-orange-200/80 dark:border-stone-800">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-stone-500">{card.label}</p>
                  <p className="text-3xl font-black mt-1">{card.value}</p>
                </div>
                <Icon className={`h-8 w-8 ${card.color}`} />
              </CardContent>
            </Card>
          );
        })}
      </div>

      <DashboardChart title="My Order Activity Breakdown" data={chartData} />
    </div>
  );
};

export default CustomerOverviewPage;
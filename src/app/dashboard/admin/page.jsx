"use client";

import { useEffect, useState } from "react";
import { Users, Store, UserCheck, Pizza, Clock, Receipt } from "lucide-react";
import { axiosSecure } from "@/lib/axiosSecure";
import DashboardChart from "@/components/shared/DashboardChart";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const AdminOverviewPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAdminStats = async () => {
      try {
        const res = await axiosSecure.get("/dashboard/stats");
        setStats(res.data);
      } catch (err) {
        setStats({
          totalUsers: 0,
          totalVendors: 0,
          totalCustomers: 0,
          totalMenuItems: 0,
          pendingMenuItems: 0,
          totalTransactions: 0,
        });
      } finally {
        setLoading(false);
      }
    };
    loadAdminStats();
  }, []);

  if (loading || !stats) {
    return <Skeleton className="h-80 w-full rounded-2xl" />;
  }

  const cards = [
    { label: "Total Users", value: stats.totalUsers, icon: Users, color: "text-red-600" },
    { label: "Total Vendors", value: stats.totalVendors, icon: Store, color: "text-orange-500" },
    { label: "Total Customers", value: stats.totalCustomers, icon: UserCheck, color: "text-green-600" },
    { label: "Menu Items", value: stats.totalMenuItems, icon: Pizza, color: "text-amber-500" },
    { label: "Pending Items", value: stats.pendingMenuItems, icon: Clock, color: "text-red-500" },
    { label: "Transactions", value: stats.totalTransactions, icon: Receipt, color: "text-sky-600" },
  ];

  const chartData = [
    { name: "Vendors", value: stats.totalVendors },
    { name: "Customers", value: stats.totalCustomers },
    { name: "Menu Items", value: stats.totalMenuItems },
    { name: "Pending Items", value: stats.pendingMenuItems },
    { name: "Transactions", value: stats.totalTransactions },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Admin Overview</h1>
        <p className="text-sm text-stone-500">
          Platform-wide user counts, menu approvals, and subscription revenue metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.label} className="border-orange-200/80 dark:border-stone-800">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-stone-500">{c.label}</p>
                  <p className="text-3xl font-black mt-1">{c.value}</p>
                </div>
                <Icon className={`h-8 w-8 ${c.color}`} />
              </CardContent>
            </Card>
          );
        })}
      </div>

      <DashboardChart title="Platform Activity Overview" data={chartData} />
    </div>
  );
};

export default AdminOverviewPage;
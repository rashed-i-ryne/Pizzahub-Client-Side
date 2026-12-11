"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, X } from "lucide-react";
import { axiosSecure } from "@/lib/axiosSecure";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const VendorOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const loadVendorOrders = async () => {
      try {
        const res = await axiosSecure.get("/vendor/orders");
        setOrders(res.data);
      } catch (err) {
        toast.error("Failed to load incoming orders");
      } finally {
        setLoading(false);
      }
    };

    loadVendorOrders();
  }, [refreshKey]);

  const handleOrderAction = async (orderId, status) => {
    try {
      await axiosSecure.patch(`/vendor/orders/${orderId}/status`, { status });
      toast.success(`Order ${status}`);
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update order");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Customer Orders</h1>
        <p className="text-sm text-stone-500">
          Review incoming pizza orders and accept or reject pending requests.
        </p>
      </div>

      {loading ? (
        <p className="text-stone-500">Loading customer orders...</p>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-orange-300 dark:border-stone-800 p-12 text-center">
          <p className="font-semibold">No customer orders received yet.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Pizza Item</TableHead>
                <TableHead>Delivery Date</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Note</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>
                    <p className="font-bold text-sm">{order.customer?.name || "Customer"}</p>
                    <p className="text-xs text-stone-500">{order.customer?.email}</p>
                  </TableCell>
                  <TableCell className="font-semibold text-sm">
                    {order.item?.itemName} (${Number(order.item?.price || 0).toFixed(2)})
                  </TableCell>
                  <TableCell className="text-sm">{order.deliveryDate}</TableCell>
                  <TableCell className="text-sm max-w-[180px] truncate">
                    {order.deliveryAddress}
                  </TableCell>
                  <TableCell className="text-xs text-stone-500 max-w-[150px] truncate">
                    {order.message || "—"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`uppercase ${
                        order.status === "accepted"
                          ? "bg-green-600 text-white"
                          : order.status === "rejected"
                          ? "bg-red-600 text-white"
                          : order.status === "cancelled"
                          ? "bg-stone-500 text-white"
                          : "bg-amber-500 text-stone-950"
                      }`}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2 whitespace-nowrap">
                    {order.status === "pending" ? (
                      <>
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => handleOrderAction(order._id, "accepted")}
                        >
                          <Check className="h-4 w-4 mr-1" />
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleOrderAction(order._id, "rejected")}
                        >
                          <X className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    ) : (
                      <span className="text-xs text-stone-400">Finalized</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default VendorOrdersPage;
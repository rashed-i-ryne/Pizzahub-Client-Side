"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Eye, XCircle, CheckCircle2, Clock } from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const fallbackImg =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80";

const statusBadgeClass = (status) => {
  if (status === "accepted") return "bg-green-600 text-white";
  if (status === "rejected") return "bg-red-600 text-white";
  if (status === "cancelled") return "bg-stone-500 text-white";
  return "bg-amber-500 text-stone-950";
};

const CustomerOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancellingId, setCancellingId] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axiosSecure.get("/orders/my");
        setOrders(res.data);
      } catch (err) {
        toast.error("Failed to load your orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [refreshKey]);

  const handleCancelOrder = async (orderId) => {
    setCancellingId(orderId);
    try {
      await axiosSecure.patch(`/orders/${orderId}/cancel`);
      toast.success("Order cancelled");
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel order");
    } finally {
      setCancellingId("");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-stone-100">
          My Orders
        </h1>
        <p className="text-sm text-stone-500">
          View order timelines or cancel orders that are still pending.
        </p>
      </div>

      {loading ? (
        <p className="text-stone-500">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-orange-300 dark:border-stone-800 p-12 text-center">
          <p className="font-semibold">You have not placed any pizza orders yet.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Delivery Date</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Requested</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>
                    <div className="flex items-center gap-3 min-w-[170px]">
                      <div className="relative h-12 w-12 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={order.item?.images?.[0] || fallbackImg}
                          alt={order.item?.itemName || "Pizza"}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-sm">
                          {order.item?.itemName || "Menu Item"}
                        </p>
                        <p className="text-xs text-red-600 font-semibold">
                          ${Number(order.item?.price || 0).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">
                    {order.vendor?.businessName || order.vendor?.name || "Vendor"}
                  </TableCell>
                  <TableCell className="text-sm font-medium">{order.deliveryDate}</TableCell>
                  <TableCell className="text-sm max-w-[180px] truncate">
                    {order.deliveryAddress}
                  </TableCell>
                  <TableCell>
                    <Badge className={`uppercase ${statusBadgeClass(order.status)}`}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-stone-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right space-x-2 whitespace-nowrap">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Details
                    </Button>
                    {order.status === "pending" && (
                      <Button
                        size="sm"
                        variant="destructive"
                        disabled={cancellingId === order._id}
                        onClick={() => handleCancelOrder(order._id)}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Cancel
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={Boolean(selectedOrder)} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-md bg-white dark:bg-stone-900">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-red-600">
              Order Details &amp; Status Timeline
            </DialogTitle>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-5 text-sm">
              <div className="p-3 rounded-xl bg-orange-50 dark:bg-stone-800 space-y-1">
                <p className="font-bold text-base">
                  {selectedOrder.item?.itemName} (${Number(selectedOrder.item?.price || 0).toFixed(2)})
                </p>
                <p className="text-stone-600 dark:text-stone-300">
                  <strong>Kitchen:</strong>{" "}
                  {selectedOrder.vendor?.businessName || selectedOrder.vendor?.name}
                </p>
                <p className="text-stone-600 dark:text-stone-300">
                  <strong>Delivery Date:</strong> {selectedOrder.deliveryDate}
                </p>
                <p className="text-stone-600 dark:text-stone-300">
                  <strong>Address:</strong> {selectedOrder.deliveryAddress}
                </p>
                {selectedOrder.message && (
                  <p className="text-stone-600 dark:text-stone-300">
                    <strong>Note:</strong> {selectedOrder.message}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <p className="font-bold text-xs uppercase tracking-wider text-stone-500">
                  Order Progress
                </p>
                <div className="space-y-3 border-l-2 border-orange-300 pl-4 ml-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold">Order Submitted</p>
                      <p className="text-xs text-stone-500">
                        {new Date(selectedOrder.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    {selectedOrder.status === "pending" ? (
                      <Clock className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <p className="font-semibold">Kitchen Review</p>
                      <p className="text-xs text-stone-500 capitalize">
                        Current Status: {selectedOrder.status}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CustomerOrdersPage;
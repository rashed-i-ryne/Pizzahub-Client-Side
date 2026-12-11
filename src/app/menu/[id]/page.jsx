"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  MapPin,
  Store,
  Crown,
  ArrowLeft,
  ShoppingBag,
  AlertCircle,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { axiosSecure } from "@/lib/axiosSecure";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const fallbackImage =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80";

const ItemDetailsSkeleton = () => (
  <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
      <div className="space-y-4">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-48" />
      </div>
    </div>
  </main>
);

const ItemDetailsContent = () => {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const [orderOpen, setOrderOpen] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [message, setMessage] = useState("");
  const [submittingOrder, setSubmittingOrder] = useState(false);

  const todayStr = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if (!isPending && !session) {
      toast.info("Please sign in to view item details.");
      router.replace("/sign-in");
    }
  }, [isPending, session, router]);

  useEffect(() => {
    const loadItemDetails = async () => {
      if (!session || !id) return;
      try {
        const res = await axiosSecure.get(`/menu/${id}`);
        setItem(res.data);
        setFetchError("");
      } catch (err) {
        setFetchError(
          err.response?.data?.message || "Menu item not found or invalid ID."
        );
      } finally {
        setLoading(false);
      }
    };

    loadItemDetails();
  }, [session, id]);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!deliveryDate || !deliveryAddress.trim()) {
      toast.error("Please enter both a delivery date and delivery address.");
      return;
    }

    setSubmittingOrder(true);
    try {
      await axiosSecure.post("/orders", {
        itemId: item._id,
        deliveryDate,
        deliveryAddress: deliveryAddress.trim(),
        message: message.trim(),
      });

      toast.success("Order placed successfully! Track it in My Orders.");
      setOrderOpen(false);
      setDeliveryDate("");
      setDeliveryAddress("");
      setMessage("");
      router.push("/dashboard/customer/my-orders");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to place order. Please try again."
      );
    } finally {
      setSubmittingOrder(false);
    }
  };

  if (isPending || (!session && !fetchError) || loading) {
    return <ItemDetailsSkeleton />;
  }

  if (fetchError || !item) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="p-4 rounded-full bg-red-100 dark:bg-red-950 text-red-600">
          <AlertCircle className="h-10 w-10" />
        </div>
        <h1 className="text-2xl font-extrabold text-stone-900 dark:text-stone-100">
          Unable to Load Menu Item
        </h1>
        <p className="text-stone-600 dark:text-stone-400 max-w-md">
          {fetchError || "This menu item could not be found."}
        </p>
        <Link href="/menu">
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Browse Menu
          </Button>
        </Link>
      </main>
    );
  }

  const images = item.images?.length ? item.images : [fallbackImage];
  const activeImage = images[selectedImageIdx] || images[0];
  const userRole = session?.user?.role || "customer";
  const isOwnItem = item.vendor?._id === session?.user?.id;
  const isApproved = item.status === "approved";
  const isPremiumVendor = item.vendor?.subscriptionPlan === "premium";
  const canOrder = userRole === "customer" && !isOwnItem && isApproved;

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/menu"
        className="inline-flex items-center text-sm font-semibold text-stone-600 hover:text-red-600 dark:text-stone-400 dark:hover:text-orange-400"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Menu
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-4">
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-orange-200 dark:border-stone-800 bg-orange-100 dark:bg-stone-900 shadow-md">
            <Image
              src={activeImage}
              alt={item.itemName}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImageIdx === idx
                      ? "border-red-600 ring-2 ring-red-600/30"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={imgUrl}
                    alt={`${item.itemName} preview ${idx + 1}`}
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-red-600 hover:bg-red-600 text-white">
                {item.category}
              </Badge>
              {isPremiumVendor && (
                <Badge className="bg-amber-500 hover:bg-amber-500 text-stone-950 font-bold flex items-center gap-1">
                  <Crown className="h-3.5 w-3.5" />
                  Premium Kitchen
                </Badge>
              )}
              {!isApproved && (
                <Badge variant="destructive" className="uppercase">
                  Status: {item.status}
                </Badge>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100">
              {item.itemName}
            </h1>

            <p className="text-3xl font-black text-red-600 dark:text-orange-400">
              ${Number(item.price).toFixed(2)}
            </p>
          </div>

          <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
            {item.description}
          </p>

          <Card className="border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900">
            <CardContent className="p-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5">
                <Store className="h-4 w-4 text-orange-500 shrink-0" />
                <span className="text-stone-500">Prepared by:</span>
                <span className="font-bold text-stone-900 dark:text-stone-100">
                  {item.vendor?.businessName || item.vendor?.name || "Local Pizzeria"}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-red-600 shrink-0" />
                <span className="text-stone-500">Kitchen Area:</span>
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                  {item.location}
                </span>
              </div>
            </CardContent>
          </Card>

          {canOrder ? (
            <Dialog open={orderOpen} onOpenChange={setOrderOpen}>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold px-8"
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Order This Pizza
                </Button>
              </DialogTrigger>

              <DialogContent className="sm:max-w-md bg-white dark:bg-stone-900">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold text-red-600">
                    Complete Your Order
                  </DialogTitle>
                  <DialogDescription>
                    Ordering <strong>{item.itemName}</strong> ($
                    {Number(item.price).toFixed(2)}) from{" "}
                    <strong>
                      {item.vendor?.businessName || item.vendor?.name}
                    </strong>
                    .
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="rounded-lg bg-orange-50 dark:bg-stone-800/70 p-3 text-xs space-y-1 text-stone-600 dark:text-stone-300">
                    <p>
                      <strong>Customer:</strong> {session.user.name} (
                      {session.user.email})
                    </p>
                    <p>
                      <strong>Payment Method:</strong> Cash on Delivery
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="deliveryDate" className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-red-600" />
                      Delivery Date
                    </Label>
                    <Input
                      id="deliveryDate"
                      type="date"
                      min={todayStr}
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="deliveryAddress">Delivery Address</Label>
                    <Input
                      id="deliveryAddress"
                      placeholder="House 12, Road 5, Dhanmondi, Dhaka"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="message">
                      Additional Message / Special Instructions (Optional)
                    </Label>
                    <Textarea
                      id="message"
                      rows={3}
                      placeholder="Extra chili flakes, ring the doorbell, etc."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setOrderOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={submittingOrder}
                      className="bg-red-600 hover:bg-red-700 text-white font-semibold"
                    >
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      {submittingOrder ? "Placing Order..." : "Confirm Order"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          ) : (
            <div className="rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800 p-4 text-sm text-amber-900 dark:text-amber-200">
              {!isApproved
                ? "This item is currently unavailable for ordering."
                : isOwnItem
                ? "Vendors cannot place orders on their own menu items."
                : userRole === "admin"
                ? "Admin accounts cannot place customer orders."
                : "Only Customer accounts can place food orders."}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

const ItemDetailsPage = () => {
  return (
    <Suspense fallback={<ItemDetailsSkeleton />}>
      <ItemDetailsContent />
    </Suspense>
  );
};

export default ItemDetailsPage;
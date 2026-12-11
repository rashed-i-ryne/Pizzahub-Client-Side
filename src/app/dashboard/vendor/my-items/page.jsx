"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2, PlusCircle, Power } from "lucide-react";
import { axiosSecure } from "@/lib/axiosSecure";
import { PIZZA_CATEGORIES } from "@/components/home/CategoriesSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const fallbackImg =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80";

const VendorMenuItemsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editItem, setEditItem] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const loadVendorItems = async () => {
      try {
        const res = await axiosSecure.get("/vendor/menu");
        setItems(res.data);
      } catch (err) {
        toast.error("Failed to fetch your menu items");
      } finally {
        setLoading(false);
      }
    };

    loadVendorItems();
  }, [refreshKey]);

  const handleToggleAvailability = async (item) => {
    const nextStatus = item.status === "approved" ? "inactive" : "approved";
    try {
      await axiosSecure.patch(`/vendor/menu/${item._id}`, { status: nextStatus });
      toast.success(`Item marked as ${nextStatus}`);
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update availability");
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    setSavingEdit(true);
    try {
      await axiosSecure.patch(`/vendor/menu/${editItem._id}`, {
        itemName: editItem.itemName,
        category: editItem.category,
        price: Number(editItem.price),
        location: editItem.location,
        description: editItem.description,
      });
      toast.success("Menu item updated");
      setEditItem(null);
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update item");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await axiosSecure.delete(`/menu/${id}`);
      toast.success("Menu item deleted");
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete item");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">My Menu Items</h1>
          <p className="text-sm text-stone-500">
            Manage your pizzas, prices, availability, and approval status.
          </p>
        </div>
        <Link href="/dashboard/vendor/add-item">
          <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Menu Item
          </Button>
        </Link>
      </div>

      {loading ? (
        <p className="text-stone-500">Loading menu items...</p>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-orange-300 dark:border-stone-800 p-12 text-center">
          <p className="font-semibold">You haven&apos;t added any menu items yet.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>
                    <div className="flex items-center gap-3 min-w-[180px]">
                      <div className="relative h-12 w-12 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={item.images?.[0] || fallbackImg}
                          alt={item.itemName}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <span className="font-bold text-sm">{item.itemName}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{item.category}</TableCell>
                  <TableCell className="font-bold text-red-600">
                    ${Number(item.price).toFixed(2)}
                  </TableCell>
                  <TableCell className="text-sm">{item.location}</TableCell>
                  <TableCell>
                    <Badge
                      className={`uppercase ${
                        item.status === "approved"
                          ? "bg-green-600 text-white"
                          : item.status === "rejected"
                          ? "bg-red-600 text-white"
                          : item.status === "inactive"
                          ? "bg-stone-500 text-white"
                          : "bg-amber-500 text-stone-950"
                      }`}
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2 whitespace-nowrap">
                    {["approved", "inactive"].includes(item.status) && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleToggleAvailability(item)}
                      >
                        <Power className="h-3.5 w-3.5 mr-1" />
                        {item.status === "approved" ? "Pause" : "Activate"}
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditItem({ ...item })}
                    >
                      <Pencil className="h-3.5 w-3.5 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDeleteItem(item._id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={Boolean(editItem)} onOpenChange={() => setEditItem(null)}>
        <DialogContent className="sm:max-w-md bg-white dark:bg-stone-900">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-red-600">
              Update Menu Item
            </DialogTitle>
          </DialogHeader>

          {editItem && (
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Item Name</Label>
                <Input
                  value={editItem.itemName}
                  onChange={(e) =>
                    setEditItem({ ...editItem, itemName: e.target.value })
                  }
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <Select
                    value={editItem.category}
                    onValueChange={(val) =>
                      setEditItem({ ...editItem, category: val })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PIZZA_CATEGORIES.map((c) => (
                        <SelectItem key={c.name} value={c.name}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label>Price ($)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={editItem.price}
                    onChange={(e) =>
                      setEditItem({ ...editItem, price: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Location</Label>
                <Input
                  value={editItem.location}
                  onChange={(e) =>
                    setEditItem({ ...editItem, location: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label>Description</Label>
                <Textarea
                  rows={3}
                  value={editItem.description}
                  onChange={(e) =>
                    setEditItem({ ...editItem, description: e.target.value })
                  }
                  required
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditItem(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={savingEdit}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  {savingEdit ? "Saving..." : "Save Updates"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default VendorMenuItemsPage;
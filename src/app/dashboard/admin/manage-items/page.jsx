"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Check, X, Trash2, Search } from "lucide-react";
import { axiosSecure } from "@/lib/axiosSecure";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const fallbackImg =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80";

const ManageMenuItemsAdminPage = () => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const loadAllItems = async () => {
      try {
        const res = await axiosSecure.get("/admin/menu");
        setItems(res.data);
      } catch (err) {
        toast.error("Failed to fetch submitted menu items");
      } finally {
        setLoading(false);
      }
    };

    loadAllItems();
  }, [refreshKey]);

  const handleStatusUpdate = async (id, status) => {
    try {
      await axiosSecure.patch(`/admin/menu/${id}/status`, { status });
      toast.success(`Item marked as ${status}`);
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error("Failed to update item status");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosSecure.delete(`/menu/${id}`);
      toast.success("Item deleted");
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error("Failed to delete item");
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.itemName
      ?.toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Manage Menu Items</h1>
        <p className="text-sm text-stone-500">
          Approve or reject vendor submissions and moderate published pizzas.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <p className="text-stone-500">Loading menu items...</p>
      ) : (
        <div className="rounded-2xl border border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Moderation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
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
                  <TableCell className="text-sm">
                    {item.vendor?.businessName || item.vendor?.name || "Vendor"}
                  </TableCell>
                  <TableCell className="text-sm">{item.category}</TableCell>
                  <TableCell className="font-bold text-red-600">
                    ${Number(item.price).toFixed(2)}
                  </TableCell>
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
                    {item.status !== "approved" && (
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => handleStatusUpdate(item._id, "approved")}
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                    )}
                    {item.status !== "rejected" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleStatusUpdate(item._id, "rejected")}
                      >
                        <X className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(item._id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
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

export default ManageMenuItemsAdminPage;
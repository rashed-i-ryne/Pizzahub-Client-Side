"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PlusCircle } from "lucide-react";
import { axiosSecure } from "@/lib/axiosSecure";
import { uploadImageToImgBB } from "@/utils/imgbb";
import { PIZZA_CATEGORIES } from "@/components/home/CategoriesSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AddMenuItemPage = () => {
  const router = useRouter();
  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState(PIZZA_CATEGORIES[0].name);
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleAddMenuItem = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      toast.error("Please select a pizza image file to upload.");
      return;
    }

    setSubmitting(true);
    try {
      const uploadedUrl = await uploadImageToImgBB(imageFile);

      await axiosSecure.post("/vendor/menu", {
        itemName: itemName.trim(),
        category,
        description: description.trim(),
        price: Number(price),
        location: location.trim(),
        images: [uploadedUrl],
      });

      toast.success("Menu item submitted! Awaiting Admin approval.");
      router.push("/dashboard/vendor/my-items");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed to add menu item");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Add Menu Item</h1>
        <p className="text-sm text-stone-500">
          Free plan allows up to 3 active/pending items. New items require Admin approval.
        </p>
      </div>

      <Card className="border-orange-200 dark:border-stone-800">
        <CardHeader>
          <CardTitle className="text-lg">Pizza / Menu Item Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddMenuItem} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="itemName">Item Name</Label>
              <Input
                id="itemName"
                placeholder="Smoky BBQ Beef Pizza"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PIZZA_CATEGORIES.map((cat) => (
                      <SelectItem key={cat.name} value={cat.name}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="price">Price ($ USD)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="1"
                  placeholder="14.99"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="location">Restaurant Area / City</Label>
              <Input
                id="location"
                placeholder="Banani, Dhaka"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={3}
                placeholder="Hand-stretched sourdough crust topped with mozzarella, smoky beef, and roasted peppers..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="itemImage">Item Image (Required, uploaded to ImgBB)</Label>
              <Input
                id="itemImage"
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                required
              />
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold"
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              {submitting ? "Uploading & Publishing..." : "Publish Menu Item"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddMenuItemPage;
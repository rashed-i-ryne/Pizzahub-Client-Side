"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { axiosSecure } from "@/lib/axiosSecure";
import { uploadImageToImgBB } from "@/utils/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const VendorProfilePage = () => {
  const { data: session, refetch } = useSession();
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await axiosSecure.get("/users/me");
        setName(res.data.name || "");
        setBusinessName(res.data.businessName || "");
      } catch (err) {
        setName(session?.user?.name || "");
      }
    };
    loadProfile();
  }, [session]);

  const handleSaveVendorProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let imageUrl = session?.user?.image || "";
      if (imageFile) {
        imageUrl = await uploadImageToImgBB(imageFile);
      }

      await axiosSecure.patch("/users/me", {
        name: name.trim(),
        businessName: businessName.trim(),
        image: imageUrl,
      });

      await refetch();
      toast.success("Restaurant profile updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Restaurant Profile</h1>
        <p className="text-sm text-stone-500">
          Update your owner name, restaurant display name, and avatar.
        </p>
      </div>

      <Card className="border-orange-200 dark:border-stone-800">
        <CardHeader>
          <CardTitle className="text-lg">Vendor Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveVendorProfile} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Email (Read-Only)</Label>
              <Input value={session?.user?.email || ""} disabled />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="ownerName">Owner Name</Label>
              <Input
                id="ownerName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="bizName">Restaurant / Business Name</Label>
              <Input
                id="bizName"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="avatar">Profile / Logo Image (Optional)</Label>
              <Input
                id="avatar"
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              />
            </div>

            <Button
              type="submit"
              disabled={saving}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold"
            >
              {saving ? "Saving..." : "Save Profile"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorProfilePage;
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { axiosSecure } from "@/lib/axiosSecure";
import { uploadImageToImgBB } from "@/utils/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CustomerProfilePage = () => {
  const { data: session, refetch } = useSession();
  const [name, setName] = useState(session?.user?.name || "");
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    setSaving(true);
    try {
      let imageUrl = session?.user?.image || "";
      if (imageFile) {
        imageUrl = await uploadImageToImgBB(imageFile);
      }

      await axiosSecure.patch("/users/me", {
        name: name.trim(),
        image: imageUrl,
      });

      await refetch();
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Profile Settings</h1>
        <p className="text-sm text-stone-500">Update your display name and profile picture.</p>
      </div>

      <Card className="border-orange-200 dark:border-stone-800">
        <CardHeader>
          <CardTitle className="text-lg">Account Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Email (Read-Only)</Label>
              <Input value={session?.user?.email || ""} disabled />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="avatar">New Profile Image (Optional)</Label>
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
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerProfilePage;
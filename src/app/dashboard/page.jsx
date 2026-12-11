"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signOut, useSession } from "@/lib/auth-client";
import { axiosSecure } from "@/lib/axiosSecure";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const DashboardTestPage = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [backendProfile, setBackendProfile] = useState(null);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/sign-in");
    }
  }, [isPending, session, router]);

  useEffect(() => {
    const fetchVerifiedProfile = async () => {
      if (!session) return;
      try {
        const res = await axiosSecure.get("/users/me");
        setBackendProfile(res.data);
        setApiError("");
      } catch (err) {
        setApiError(err.response?.data?.message || "Failed to verify JWT on Express");
      }
    };

    fetchVerifiedProfile();
  }, [session]);

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out");
    router.push("/sign-in");
  };

  if (isPending || !session) {
    return (
      <main className="flex-1 flex items-center justify-center p-8">
        <p className="text-stone-600 font-medium">Verifying session...</p>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-2xl w-full mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-red-600">PizzaHub Auth & API Check</h1>
        <div className="flex gap-2">
          <Link href="/">
            <Button variant="outline">Home</Button>
          </Link>
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Better Auth Session</span>
            <Badge className="bg-orange-500 text-white uppercase">
              {backendProfile?.role || session.user.role || "customer"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p><strong>Name:</strong> {session.user.name}</p>
          <p><strong>Email:</strong> {session.user.email}</p>
          <p><strong>User ID:</strong> {session.user.id}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Express JWT Middleware Verification (`GET /api/users/me`)</CardTitle>
        </CardHeader>
        <CardContent>
          {apiError ? (
            <p className="text-red-600 font-medium">{apiError}</p>
          ) : backendProfile ? (
            <pre className="bg-stone-100 p-3 rounded-md text-xs overflow-x-auto">
              {JSON.stringify(backendProfile, null, 2)}
            </pre>
          ) : (
            <p className="text-stone-500 text-sm">Fetching MongoDB user via JWT...</p>
          )}
        </CardContent>
      </Card>
    </main>
  );
};

export default DashboardTestPage;
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

const DashboardRootRedirect = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.replace("/sign-in");
      return;
    }
    const role = session.user.role || "customer";
    router.replace(`/dashboard/${role}`);
  }, [isPending, session, router]);

  return (
    <div className="flex-1 flex items-center justify-center p-12 text-stone-500">
      Redirecting to your dashboard...
    </div>
  );
};

export default DashboardRootRedirect;
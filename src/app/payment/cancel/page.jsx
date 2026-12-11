"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { XCircle, ArrowLeft } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PaymentCancelPage = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/sign-in");
    }
  }, [isPending, session, router]);

  if (isPending || !session) {
    return (
      <main className="flex-1 flex items-center justify-center p-8">
        <p className="text-stone-500 font-medium">Verifying session...</p>
      </main>
    );
  }

  return (
    <main className="flex-1 flex items-center justify-center p-6">
      <Card className="w-full max-w-lg border-red-200 dark:border-red-900 shadow-lg text-center">
        <CardHeader className="space-y-3">
          <div className="mx-auto p-4 rounded-full bg-red-100 dark:bg-red-950 text-red-600 w-fit">
            <XCircle className="h-12 w-12" />
          </div>
          <CardTitle className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-stone-100">
            Checkout Cancelled
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Your Stripe Checkout session was cancelled and no charges were made
            to your card. You can upgrade to the Vendor Premium plan anytime
            from your dashboard.
          </p>

          <Link href="/dashboard/vendor/subscription">
            <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Subscription Plans
            </Button>
          </Link>
        </CardContent>
      </Card>
    </main>
  );
};

export default PaymentCancelPage;
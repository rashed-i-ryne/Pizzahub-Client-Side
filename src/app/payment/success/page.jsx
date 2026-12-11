"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Crown, LayoutDashboard } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PaymentSuccessContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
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
      <Card className="w-full max-w-lg border-green-200 dark:border-green-900 shadow-lg text-center">
        <CardHeader className="space-y-3">
          <div className="mx-auto p-4 rounded-full bg-green-100 dark:bg-green-950 text-green-600 w-fit">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <CardTitle className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-stone-100">
            Payment Received!
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Thank you for upgrading to{" "}
            <strong className="text-amber-600 dark:text-amber-400">
              PizzaHub Vendor Premium
            </strong>
            . Your subscription benefits (unlimited menu items, Premium badge,
            and featured homepage placement) activate automatically once Stripe
            confirms the webhook event.
          </p>

          {sessionId && (
            <div className="rounded-lg bg-stone-100 dark:bg-stone-900 p-3 text-xs text-stone-500 break-all">
              Checkout Reference: {sessionId}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/dashboard/vendor/subscription">
              <Button className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold">
                <Crown className="mr-2 h-4 w-4" />
                View Subscription Status
              </Button>
            </Link>
            <Link href="/dashboard/vendor">
              <Button variant="outline" className="w-full sm:w-auto">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Vendor Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
};

const PaymentSuccessPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center p-8 text-stone-500">
          Loading payment confirmation...
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
};

export default PaymentSuccessPage;
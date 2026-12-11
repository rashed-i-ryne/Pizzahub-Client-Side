import Link from "next/link";
import { Pizza } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-5">
      <div className="p-4 rounded-full bg-red-100 dark:bg-red-950 text-red-600">
        <Pizza className="h-12 w-12" />
      </div>
      <h1 className="text-4xl font-extrabold text-stone-900 dark:text-stone-100">
        404 — Slice Not Found
      </h1>
      <p className="max-w-md text-stone-600 dark:text-stone-400">
        Looks like this page got eaten before it reached your table. Head back
        to our menu to grab something fresh.
      </p>
      <div className="flex gap-3">
        <Link href="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
        <Link href="/menu">
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            Browse Menu
          </Button>
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
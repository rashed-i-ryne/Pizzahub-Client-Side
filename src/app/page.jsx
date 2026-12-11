import Link from "next/link";
import { Button } from "@/components/ui/button";

const HomePage = () => {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6">
      <h1 className="text-4xl font-bold text-red-600">PizzaHub</h1>
      <p className="max-w-md text-stone-600">
        Backend and authentication connection workspace. Test account creation, login, Google OAuth, and JWT verification below.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/sign-up">
          <Button className="bg-red-600 hover:bg-red-700 text-white">Create Account</Button>
        </Link>
        <Link href="/sign-in">
          <Button variant="outline">Sign In</Button>
        </Link>
        <Link href="/dashboard">
          <Button variant="secondary">Protected Dashboard Check</Button>
        </Link>
      </div>
    </main>
  );
};

export default HomePage;
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Pizza,
  PlusCircle,
  ShoppingBag,
  Crown,
  UserCog,
  Users,
  ClipboardList,
  Receipt,
  LogOut,
  Menu,
} from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const ROLE_MENUS = {
  customer: [
    { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    { label: "My Orders", href: "/dashboard/customer/my-orders", icon: ShoppingBag },
    { label: "Profile Settings", href: "/dashboard/customer/profile", icon: UserCog },
  ],
  vendor: [
    { label: "Overview", href: "/dashboard/vendor", icon: LayoutDashboard },
    { label: "My Menu Items", href: "/dashboard/vendor/my-items", icon: Pizza },
    { label: "Add Menu Item", href: "/dashboard/vendor/add-item", icon: PlusCircle },
    { label: "Customer Orders", href: "/dashboard/vendor/orders", icon: ShoppingBag },
    { label: "Subscription", href: "/dashboard/vendor/subscription", icon: Crown },
    { label: "Profile Settings", href: "/dashboard/vendor/profile", icon: UserCog },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manage Users", href: "/dashboard/admin/manage-users", icon: Users },
    { label: "Manage Menu Items", href: "/dashboard/admin/manage-items", icon: ClipboardList },
    { label: "Transactions", href: "/dashboard/admin/transactions", icon: Receipt },
  ],
};

const SidebarContent = ({ session, role, pathname, onNavigate, onLogout }) => {
  const links = ROLE_MENUS[role] || ROLE_MENUS.customer;

  return (
    <div className="flex flex-col h-full justify-between p-4">
      <div className="space-y-6">
        <div className="p-4 rounded-2xl bg-orange-50 dark:bg-stone-900 border border-orange-200/80 dark:border-stone-800 space-y-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11 border border-orange-300">
              <AvatarImage src={session.user.image || ""} alt={session.user.name} />
              <AvatarFallback className="bg-red-600 text-white font-bold">
                {session.user.name?.charAt(0)?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="text-sm font-bold truncate text-stone-900 dark:text-stone-100">
                {session.user.name}
              </p>
              <p className="text-xs text-stone-500 truncate">{session.user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-red-600 hover:bg-red-600 text-white uppercase text-[10px]">
              {role}
            </Badge>
            {role === "vendor" && session.user.subscriptionPlan === "premium" && (
              <Badge className="bg-amber-500 hover:bg-amber-500 text-stone-950 font-bold text-[10px]">
                Premium
              </Badge>
            )}
          </div>
        </div>

        <nav className="space-y-1.5">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? "bg-red-600 text-white shadow-sm"
                    : "text-stone-700 dark:text-stone-300 hover:bg-orange-100/80 dark:hover:bg-stone-900"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <Button
        variant="outline"
        onClick={onLogout}
        className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50 dark:border-stone-800 dark:hover:bg-stone-900 mt-6"
      >
        <LogOut className="mr-2 h-4 w-4" />
        Logout
      </Button>
    </div>
  );
};

const DashboardLayoutContent = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const role = session?.user?.role || "customer";

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.replace("/sign-in");
      return;
    }

    if (session.user.isBlocked) {
      toast.error("Your account has been blocked by an administrator.");
      signOut().then(() => router.replace("/sign-in"));
      return;
    }

    if (pathname.startsWith("/dashboard/admin") && role !== "admin") {
      router.replace(`/dashboard/${role}`);
    } else if (pathname.startsWith("/dashboard/vendor") && role !== "vendor") {
      router.replace(`/dashboard/${role}`);
    } else if (pathname.startsWith("/dashboard/customer") && role !== "customer") {
      router.replace(`/dashboard/${role}`);
    }
  }, [isPending, session, role, pathname, router]);

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out");
    router.push("/sign-in");
  };

  if (isPending || !session) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <p className="text-stone-500 font-medium">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto">
      <aside className="hidden lg:block w-68 shrink-0 border-r border-orange-200/80 dark:border-stone-800 bg-white/70 dark:bg-stone-950">
        <SidebarContent
          session={session}
          role={role}
          pathname={pathname}
          onNavigate={() => {}}
          onLogout={handleLogout}
        />
      </aside>

      <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-orange-200/80 dark:border-stone-800 bg-white dark:bg-stone-900">
        <span className="text-sm font-bold uppercase tracking-wide text-red-600">
          {role} Dashboard
        </span>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm">
              <Menu className="h-4 w-4 mr-2" />
              Menu
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0 bg-[#FFFBEB] dark:bg-stone-950">
            <SheetHeader className="p-4 border-b border-orange-200 dark:border-stone-800">
              <SheetTitle className="text-left text-red-600 font-extrabold">
                PizzaHub Panel
              </SheetTitle>
            </SheetHeader>
            <SidebarContent
              session={session}
              role={role}
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
              onLogout={handleLogout}
            />
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">{children}</div>
    </div>
  );
};

const DashboardLayout = ({ children }) => {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center p-12 text-stone-500 font-medium">
          Loading dashboard...
        </div>
      }
    >
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
};

export default DashboardLayout;
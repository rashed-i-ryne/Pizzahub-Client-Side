"use client";

import { Suspense, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  Pizza,
  Sun,
  Moon,
  LayoutDashboard,
  UserCog,
  LogOut,
  Menu,
} from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const emptySubscribe = () => () => {};

const NavbarContent = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const role = session?.user?.role || "customer";

  const getDashboardPath = () => {
    if (role === "admin") return "/dashboard/admin";
    if (role === "vendor") return "/dashboard/vendor";
    return "/dashboard/customer";
  };

  const getProfilePath = () => {
    if (role === "admin") return "/dashboard/admin";
    if (role === "vendor") return "/dashboard/vendor/profile";
    return "/dashboard/customer/profile";
  };

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out successfully");
    setMobileOpen(false);
    router.push("/sign-in");
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Browse Menu", href: "/menu" },
    ...(session ? [{ label: "Dashboard", href: getDashboardPath() }] : []),
  ];

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-orange-200/80 dark:border-stone-800 bg-[#FFFBEB]/95 dark:bg-stone-950/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-xl bg-red-600 text-white shadow-sm group-hover:bg-orange-500 transition-colors">
            <Pizza className="h-5 w-5" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-red-600 dark:text-red-500">
            Pizza<span className="text-orange-500">Hub</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${
                isActive(link.href)
                  ? "text-red-600 dark:text-orange-400"
                  : "text-stone-700 hover:text-red-600 dark:text-stone-300 dark:hover:text-orange-400"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full text-stone-700 dark:text-stone-300"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          )}

          {isPending ? (
            <div className="h-9 w-24 rounded-md bg-orange-100 dark:bg-stone-800 animate-pulse" />
          ) : session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2.5 rounded-full border border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-3 py-1.5 hover:border-red-400 transition-colors">
                  <Avatar className="h-7 w-7">
                    <AvatarImage src={session.user.image || ""} alt={session.user.name} />
                    <AvatarFallback className="bg-red-600 text-white text-xs font-bold">
                      {session.user.name?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-semibold max-w-[120px] truncate">
                    {session.user.name}
                  </span>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <p className="font-semibold truncate">{session.user.name}</p>
                  <p className="text-xs text-stone-500 capitalize">{role} Account</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={getDashboardPath()} className="cursor-pointer">
                    <LayoutDashboard className="mr-2 h-4 w-4 text-red-600" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={getProfilePath()} className="cursor-pointer">
                    <UserCog className="mr-2 h-4 w-4 text-orange-500" />
                    Profile Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-red-600 focus:text-red-600"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/sign-in">
                <Button variant="ghost" className="font-semibold">
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>

        <div className="flex md:hidden items-center gap-2">
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          )}

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#FFFBEB] dark:bg-stone-950">
              <SheetHeader>
                <SheetTitle className="text-left text-xl font-extrabold text-red-600">
                  Pizza<span className="text-orange-500">Hub</span>
                </SheetTitle>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold ${
                      isActive(link.href)
                        ? "bg-red-600 text-white"
                        : "text-stone-700 dark:text-stone-300 hover:bg-orange-100 dark:hover:bg-stone-900"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {session ? (
                  <>
                    <Link
                      href={getProfilePath()}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-2 rounded-lg text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-orange-100 dark:hover:bg-stone-900"
                    >
                      Profile Settings
                    </Link>
                    <Button
                      variant="destructive"
                      onClick={handleLogout}
                      className="mt-2 w-full"
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <div className="mt-4 flex flex-col gap-2">
                    <Link href="/sign-in" onClick={() => setMobileOpen(false)}>
                      <Button variant="outline" className="w-full">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/sign-up" onClick={() => setMobileOpen(false)}>
                      <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

const Navbar = () => {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 w-full h-16 border-b border-orange-200/80 dark:border-stone-800 bg-[#FFFBEB]/95 dark:bg-stone-950/95 backdrop-blur" />
      }
    >
      <NavbarContent />
    </Suspense>
  );
};

export default Navbar;
import "./globals.css";
import { Toaster } from "sonner";
import ThemeProvider from "@/providers/ThemeProvider";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export const metadata = {
  title: "PizzaHub | Hot & Fresh Pizza Delivered to Your Door",
  description:
    "Discover artisan local pizza shops, browse menus, and order hot fresh pizza delivered to your door.",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <Navbar />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
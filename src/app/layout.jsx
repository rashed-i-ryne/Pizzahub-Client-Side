import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "PizzaHub | Hot & Fresh Pizza Delivered to Your Door",
  description: "Order fresh artisan pizzas from local vendors or grow your pizza business.",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
};

export default RootLayout;
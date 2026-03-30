import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { AppProvider } from "@/context/AppContext";
import AuthModal from "@/components/AuthModal";
import CartDrawer from "@/components/CartDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Street Eats I-10 | Best Wraps in Islamabad",
  description: "Street Eats I-10 offers the best wraps, loaded fries, and fast food in Islamabad. Affordable, delicious, and open till 2 AM.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground flex flex-col overflow-x-hidden">
        <AppProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <AuthModal />
          <CartDrawer />
          <FloatingWhatsApp />
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}

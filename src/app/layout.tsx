import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { StoreProvider } from "@/context/StoreContext";
import CartDrawer from "@/components/CartDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";
import ProfileModal from "@/components/ProfileModal";
import Chatbot from "@/components/Chatbot";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "The LED Plus | Premium Commercial Lighting",
  description: "One shop stop for all your Led lights!!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${montserrat.variable} ${playfair.variable} font-[family-name:var(--font-montserrat)] antialiased`}>
        <StoreProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          
          {/* Global Modals, Drawers & Chatbot */}
          <CartDrawer />
          <WishlistDrawer />
          <ProfileModal />
          <Chatbot />
        </StoreProvider>
      </body>
    </html>
  );
}

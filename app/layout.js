import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import menuData from "@/data/menu.json";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const bodySans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: `${menuData.site.restaurantName} — South Indian Restaurant`,
  description: menuData.site.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${bodySans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#faf8f3] font-[family-name:var(--font-body)] text-[#2d2d2d]">
        {children}
      </body>
    </html>
  );
}

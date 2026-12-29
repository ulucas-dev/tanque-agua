import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"] });

export const metadata = {
  title: "AquaSense",
  description: "Vê se o tanque de água está cheio.",
};

export const viewport = {
  themeColor: "#17122e",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body className={figtree.className}>{children}</body>
    </html>
  );
}

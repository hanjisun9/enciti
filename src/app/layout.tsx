import "./globals.css";
import type { Metadata } from "next";
import Navbar from "./components/navbar/page";

export const metadata: Metadata = {
  title: "My Website",
  description: "Website dengan Navbar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}

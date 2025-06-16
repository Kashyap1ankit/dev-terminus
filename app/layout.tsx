import type { Metadata } from "next";

import "./globals.css";
import Navbar from "@/components/navbar";
import { Toaster } from "@/components/ui/sonner";
export const metadata: Metadata = {
  title: "DevTerminus",
  description: "Test your immunity against automation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className=" bg-primary-bg min-h-screen">
        <Navbar />

        <main
          className={` max-w-11/12 xl:max-w-7xl mx-auto border-x border-zinc-600 min-h-screen `}
        >
          {children}
        </main>

        <Toaster />
      </body>
    </html>
  );
}

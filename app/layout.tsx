import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "./_components/SiteShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "LVR Photos & Events",
  description:
    "Indian event management and photography studio specializing in candid photography, wedding photography, outdoor shoots, kids photography, and cinematic films.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#fff8ee] text-[#321615]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

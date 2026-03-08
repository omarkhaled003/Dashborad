import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "Analytics Dashboard",
  description: "Responsive dashboard with auth, charts, and data table"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}


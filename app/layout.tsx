import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeforShield — AI Powered Forest Intelligence System",
  description: "Satellite-based AI deforestation monitoring and afforestation planning platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

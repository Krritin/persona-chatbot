import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Persona Chat — Anshuman, Abhimanyu, Kshitij",
  description:
    "Talk to AI personas of Scaler's Anshuman Singh, Abhimanyu Saxena, and Kshitij Mishra. Built for the Scaler Gen AI Prompt Engineering assignment.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

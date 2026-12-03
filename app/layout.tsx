import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://anandamyogaschool.com"),
  title: "Anandam Yoga School | International Yoga Teacher Training",
  description:
    "Explore Yoga Alliance-certified teacher trainings and retreats in Germany and Portugal with Anandam Yoga School.",
  icons: { icon: "/images/logo.png" },
  openGraph: {
    title: "Anandam Yoga School",
    description: "Traditional yoga education for modern life. Find your 2027 teacher training.",
    images: ["/images/hero-portugal-960.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff9f0",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

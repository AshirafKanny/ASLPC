import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "ASLPC Studio",
  description: "Sanity content management for ASLPC.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function StudioLayout({ children }: { children: ReactNode }) {
  return children;
}

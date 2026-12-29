import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KYU RAT — Device Access Portal",
  description: "A transparent device access demo. Camera access is only requested after your action.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}

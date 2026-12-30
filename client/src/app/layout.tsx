import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "LearnHub LMS", description: "Learning Management System" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Split the Bill",
  description: "Split a bill, tip and tax between friends.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

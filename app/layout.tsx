import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TwistUp Brand System",
  description:
    "Brand identity concept for TwistUp, a modern refreshing beverage with a twist-cap experience."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-base text-neutral-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}

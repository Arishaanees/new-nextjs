import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/Cursor";
import AuthProviderWrapper from "@/components/AuthProviderWrapper";

export const metadata: Metadata = {
  title: "Dashboard - HMS Next.js",
  description: "Modern dashboard built with Next.js and TailwindCSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProviderWrapper>
          {/* Custom cursor component - renders on all pages */}
          <CustomCursor />
          {children}
        </AuthProviderWrapper>
      </body>
    </html>
  );
}

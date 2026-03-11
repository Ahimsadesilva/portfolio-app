import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahimsa De silva | IT Consultant",
  description: "Portfolio of Ahimsa De silva, an experienced IT Consultant specializing in application support, system administration, and IT service delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#121212] text-white">
        {children}
      </body>
    </html>
  );
}

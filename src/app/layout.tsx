import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Dafa Hilmansyah — Portfolio",
  description:
    "Portfolio Muhammad Dafa Hilmansyah, Informatics graduate specializing in Data Science, Machine Learning, and Software Development.",
  keywords: [
    "Muhammad Dafa Hilmansyah",
    "Dafa Hilmansyah",
    "Data Science",
    "Machine Learning",
    "Software Development",
    "Backend Developer",
    "Portfolio",
  ],
  authors: [
    {
      name: "Muhammad Dafa Hilmansyah",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

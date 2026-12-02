/*
========================================================
  © 2026-2027 Alexa Montilla
  Website Coding Project

  Please do not copy, steal, modify, or redistribute
  this code without permission.

  If you use or share any part of this code,
  please give proper credit to Alexa Montilla
  and keep this copyright notice.

  Please do not claim this work as your own.
  LinkedIn: www.linkedin.com/in/alexa-montilla
========================================================
*/

//Self Gemini AI & learn feature only

import type { Metadata } from "next";

// Import Google Fonts directly through Next.js's built-in font optimizer.
// This loads Neuton and Montserrat automatically without layout shift.
import { Neuton, Montserrat } from "next/font/google";
import "./globals.css";

// Configure Neuton for the "SoleMate" brand title and section headings.
// 'variable' creates a CSS variable (--font-neuton) we can reference in our page.
const neuton = Neuton({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-neuton",
});

// Configure Montserrat for general UI labels, tables, buttons, and body text.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

// Metadata sets the browser tab title and search description for the whole app.
export const metadata: Metadata = {
  title: "SoleMate — Shoe Repair Shop Manager",
  description:
    "Simple intake, active invoices, and pickup reminders for shoe repair shops.",
};

// RootLayout wraps every page in the application.
// Injecting both font variables onto <html> makes them available everywhere.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${neuton.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

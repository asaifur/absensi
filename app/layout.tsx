/* eslint-disable @next/next/no-css-tags */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Absensi App",
  description: "Form login aplikasi absensi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="/assets/adminlte/css/adminlte.min.css"
        />
        <link
          rel="stylesheet"
          href="/assets/adminlte/plugins/fontawesome-free/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="/assets/adminlte/plugins/icheck-bootstrap/icheck-bootstrap.min.css"
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WordPress Security Hardener – Automated Security for WordPress",
  description: "Scan WordPress sites for vulnerabilities, implement security best practices, and monitor threats in real time. Starting at $12/mo."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="01a30b70-e783-441a-abe1-7d582cfc5c2a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}

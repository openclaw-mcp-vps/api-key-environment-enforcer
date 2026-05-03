import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Key Environment Enforcer — Prevent Prod Keys in Dev",
  description: "Scan GitHub repos and local codebases to detect production API keys in development environments. Real-time monitoring with Slack and email alerts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="51b0a00f-a47e-442b-93ab-258a1d422f29"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

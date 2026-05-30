import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalaryCoach – Negotiate Your Worth with Confidence",
  description: "Real-time AI coaching during salary negotiations. Get data-driven response suggestions and track your outcomes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d829d613-d619-41a7-b794-39340cdadd02"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

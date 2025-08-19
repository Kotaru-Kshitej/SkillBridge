import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SkillBridge - AI-Powered Career Tools",
  description: "Generate professional resumes and get personalized job guidance to accelerate your career growth.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}



import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SkillBridge",
  description: "Generate resumes and get job guidance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <div className="container mx-auto p-4 md:p-8 max-w-3xl">{children}</div>
      </body>
    </html>
  );
}



import { Header } from "@/components/header";
import { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Control - your personal developer dashboard",
  description: "A dashboard for developers to manage their tasks and projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}

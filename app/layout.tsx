import type { Metadata } from "next";
import NavBar from "../components/NavBar";
import "./globals.css"; 
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Deanson Choo",
  description: "Deanson Choo's personal portfolio website",
  
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
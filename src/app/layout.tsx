import type { Metadata } from "next";

import "../styles/globals.css";
import { SocialMedia } from "@/components/SocialMedia";
import { Header } from "@/layout/Header";
import { FooterLayout } from "@/layout/Footer";



export const metadata: Metadata = {
  title:{
    default:'My Water Boat',
    template:'%s - My Water Boat'
  },
  description: "My water boat site",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SocialMedia/>
        <Header/>
        {children}
        <FooterLayout/>
      </body>
    </html>
  );
}

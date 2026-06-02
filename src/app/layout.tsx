import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Ghien Banh Mi & Cafe - Authentic Vietnamese Flavors',
  description: 'Experience the best of Vietnamese cuisine with Ghien Banh Mi & Cafe. Authentic banh mi, delicious coffee, and fresh dishes made with passion.',
  keywords: ["Banh Mi, Vietnamese food, Cafe, Coffee, Vietnamese sandwich, authentic, fresh, delicious, restaurant, food, Ghien"],
  openGraph: {
    "title": "Ghien Banh Mi & Cafe",
    "description": "Authentic Vietnamese Banh Mi & Cafe",
    "url": "/",
    "siteName": "Ghien Banh Mi & Cafe",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/vietnamese-banh-mi-sandwich-wooden-tablevietnamese-banh-mi-sandwich-wooden-table_123827-31224.jpg",
        "alt": "Delicious banh mi sandwich"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Ghien Banh Mi & Cafe",
    "description": "Authentic Vietnamese Banh Mi & Cafe",
    "images": [
      "http://img.b2bpic.net/free-photo/vietnamese-banh-mi-sandwich-wooden-tablevietnamese-banh-mi-sandwich-wooden-table_123827-31224.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

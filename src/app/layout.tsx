import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LenisProvider from "@/components/providers/LenisProvider";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";


import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://saitechacademy.com"),

  title: {
    default:
      "Software Training Institute in Bhubaneswar | Sai Tech Academy",
    template: "%s | Sai Tech Academy",
  },

  description:
    "Sai Tech Academy provides practical software training in Java Full Stack, Data Analytics, Data Engineering, Python Development, DevOps and AI. Build industry-ready skills in Bhubaneswar, Odisha.",

  applicationName: "Sai Tech Academy",

  authors: [{ name: "Sai Tech Academy" }],

  creator: "Sai Tech Academy",

  publisher: "Sai Tech Academy",

  category: "Education",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Sai Tech Academy",
    title:
      "Software Training Institute in Bhubaneswar | Sai Tech Academy",
    description:
      "Learn Java Full Stack, Data Analytics, Data Engineering, Python, DevOps and AI with practical training at Sai Tech Academy.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sai Tech Academy - Software Training Institute",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Software Training Institute in Bhubaneswar | Sai Tech Academy",
    description:
      "Learn Java Full Stack, Data Analytics, Data Engineering, Python, DevOps and AI at Sai Tech Academy.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      { url: "/saitech-logo.png", sizes: "64x64", type: "image/png" },
      { url: "/saitech-logo.png", sizes: "128x128", type: "image/png" },
    ],
    shortcut: "/saitech-logo.png",
    apple: {
      url: "/saitech-logo.png",
      sizes: "180x180",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <LenisProvider>
          <Navbar />
           <OrganizationJsonLd />
          {children}
          <Footer />
          <WhatsAppButton />
        </LenisProvider>
      </body>
    </html>
  );
}

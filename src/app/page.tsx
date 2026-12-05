
import type { Metadata } from "next";
import HomePageClient from "./HomePageClient";

export const metadata: Metadata = {
  title: {
    absolute:
      "Software Training Institute in Bhubaneswar | Sai Tech Academy",
  },

  description:
    "Join Sai Tech Academy in Bhubaneswar for practical training in Java Full Stack, Data Analytics, Data Engineering, Python Development, DevOps and AI. Learn through industry-oriented projects.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    title: "Software Training Institute in Bhubaneswar | Sai Tech Academy",
    description:
      "Join Sai Tech Academy in Bhubaneswar for practical training in Java Full Stack, Data Analytics, Data Engineering, Python Development, DevOps and AI.",
    url: "/",
    siteName: "Sai Tech Academy",
    locale: "en_IN",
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
    title: "Software Training Institute in Bhubaneswar | Sai Tech Academy",
    description:
      "Practical IT training in Java Full Stack, Python, Data Analytics, Data Engineering, DevOps and AI at Sai Tech Academy.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function HomePage() {
  return <HomePageClient />;
}

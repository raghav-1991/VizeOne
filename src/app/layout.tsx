import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Footer, Navigation } from "@/components/sections";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteConfig = {
  name: "VizeONE",
  title: "AI Technical Documentation Software | QR Code Manuals For Equipment - VizeONE",
  description:
  "VizeONE helps teams work smarter with AI Knowledge Base for Field Service Teams and AR Training For Industrial Technicians, enabling faster support, guidance, and strong on-site performance.",

  url: "https://vizeone.com",
  ogImage: "/og-image.png",
  twitterHandle: "@vizeone",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "OEM",
    "Product Documentation",
    "Installation Workflows",
    "AR Guidance",
    "Augmented Reality",
    "Troubleshooting",
    "After-Sales Support",
    "Technical Documentation",
    "Service Manuals",
    "3D Product Visualization",
    "QR Code Support",
    "AI Knowledge Base",
    "Field Service",
    "Equipment Maintenance",
    "Interactive Manuals",
    "Video Tutorials",
    "Manufacturing",
    "Industrial Equipment",
    "Customer Support",
    "Self-Service Portal",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Icons
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },

  // Manifest
  manifest: "/manifest.json",

  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - AI-Powered Product Documentation & AR Guidance for OEMs`,
      },
    ],
  },

  // Twitter
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.twitterHandle,
    site: siteConfig.twitterHandle,
  },

  // Alternates for international SEO
  alternates: {
    canonical: siteConfig.url,
    languages: {
      "en-US": siteConfig.url,
      "x-default": siteConfig.url,
    },
  },

  // App Links for mobile deep linking
  appLinks: {
    web: {
      url: siteConfig.url,
      should_fallback: true,
    },
  },

  // Verification (add your verification codes when ready)
  // verification: {
  //   google: "your-google-verification-code",
  //   yandex: "your-yandex-verification-code",
  //   bing: "your-bing-verification-code",
  // },

  // Other
  category: "technology",
  classification: "OEM Software, Product Documentation, After-Sales Support",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  other: {
    "msapplication-TileColor": "#6366f1",
    "msapplication-config": "/browserconfig.xml",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "VizeONE",
  },
};

// JSON-LD Structured Data for Enterprise SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vizeone.com/#organization",
      name: "VizeONE",
      url: "https://vizeone.com",
      logo: {
        "@type": "ImageObject",
        url: "https://vizeone.com/icon-512.png",
        width: 512,
        height: 512,
      },
      sameAs: [
        "https://twitter.com/vizeone",
        "https://linkedin.com/company/vizeone",
        "https://github.com/vizeone",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        availableLanguage: ["English"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://vizeone.com/#website",
      url: "https://vizeone.com",
      name: "VizeONE",
      description:
  "AI Technical Documentation Software with QR Code Manuals and AR Training for Field Service Teams",

      publisher: {
        "@id": "https://vizeone.com/#organization",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://vizeone.com/?s={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://vizeone.com/#webpage",
      url: "https://vizeone.com",
      name: "AI Technical Documentation Software | QR Code Manuals For Equipment - VizeONE",
     description:
  "VizeONE helps teams work smarter with AI Knowledge Base for Field Service Teams and AR Training For Industrial Technicians, enabling faster support, guidance, and strong on-site performance.",
      isPartOf: {
        "@id": "https://vizeone.com/#website",
      },
      about: {
        "@id": "https://vizeone.com/#organization",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://vizeone.com/og-image.png",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://vizeone.com/#software",
      name: "VizeONE",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web Browser",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "0",
        highPrice: "999",
        offerCount: "3",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        ratingCount: "150",
        bestRating: "5",
        worstRating: "1",
      },
      featureList: [
        "AI-Powered Knowledge Base",
        "AR/VR Guided Workflows",
        "Video Intelligence Processing",
        "QR Code Support System",
        "Enterprise Integration",
        "Advanced Analytics Dashboard",
        "3D Product Visualization",
        "Multi-language Support",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://vizeone.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is VizeONE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "VizeONE is an AI-powered platform that transforms product documentation, manuals, videos, and 3D models into interactive knowledge bases accessible via QR codes, providing AR-guided installation workflows and AI troubleshooting for OEMs.",
          },
        },
        {
          "@type": "Question",
          name: "How does VizeONE help OEMs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "VizeONE empowers OEMs with intelligent product documentation, AR-guided installation workflows, AI-powered troubleshooting, and comprehensive after-sales support tools to enhance customer experience and reduce support costs.",
          },
        },
        {
          "@type": "Question",
          name: "Does VizeONE support AR/VR features?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, VizeONE provides advanced AR/VR capabilities including AR-guided installation workflows, 3D product visualization, and immersive training experiences for field technicians and end users.",
          },
        },
        {
          "@type": "Question",
          name: "Can VizeONE integrate with existing enterprise systems?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, VizeONE offers enterprise-grade integrations with CRM, ERP, and service management platforms, along with API access for custom integrations and workflow automation.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vizeone.com/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://vizeone.com",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <Script
          id="json-ld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navigation />

  <main className="min-h-screen">
    {children}
  </main>

  <Footer />
        <div className="noise-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}

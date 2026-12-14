import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { NoiseOverlay } from "@/components/ui/noise-overlay";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import ScrollToTop from "@/components/ui/scroll-to-top";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SpeedInsights } from "@vercel/speed-insights/next"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://msaimraza.vercel.app"),
  title: {
    default: "Muhammad Saim Raza | Frontend Developer | React & Next.js",
    template: "%s | Muhammad Saim Raza"
  },
  description: "Frontend Developer with 3+ years of experience building modern, responsive, and production-ready web applications using React.js, Next.js, JavaScript, and TypeScript.",
  keywords: ["Frontend Developer", "Frontend Developer", "React.js Developer", "Next.js Developer", "TypeScript Developer", "Figma to Code", "Remote Developer"],
  authors: [{ name: "Muhammad Saim Raza" }],
  creator: "Muhammad Saim Raza",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://msaimraza.vercel.app",
    title: "Muhammad Saim Raza | Frontend Developer | React & Next.js",
    description: "Building modern, responsive, production-ready web experiences with React.js and Next.js.",
    siteName: "Muhammad Saim Raza Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Saim Raza | Frontend Developer",
    description: "Building modern, responsive, production-ready web experiences with React.js and Next.js.",
    creator: "@msaimraz"
  },
  verification: {
    google: "x_zpNU3JGLgwKdPrGAnyaa7eXTPYxs7zjK-zcfJzddU",
  },
  icons: {
    icon: "/icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Muhammad Saim Raza",
    "jobTitle": "Frontend Developer",
    "url": "https://msaimraza.vercel.app",
    "sameAs": [
      "https://github.com/msaimraz",
      "https://linkedin.com/in/m-saim-raza",
      "https://upwork.com/freelancers/msaimraz"
    ],
    "description": "Frontend Developer specializing in React.js, Next.js, JavaScript, and TypeScript, building responsive web applications for international clients.",
    "knowsAbout": ["React.js", "Next.js", "JavaScript", "TypeScript", "Figma to Code", "REST APIs", "Responsive UI"]
  };

  return (
    <html lang="en" suppressHydrationWarning className={cn(inter.variable, outfit.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={cn(
          "font-sans font-display bg-background text-foreground antialiased selection:bg-white/20 selection:text-white"
        )}
      >
        <SmoothScroll>
          <AnnouncementBar />
          <ScrollProgress />
          <NoiseOverlay />
          <CustomCursor />
          <ScrollToTop />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
        <SpeedInsights />
      </body>
    </html>
  );
}

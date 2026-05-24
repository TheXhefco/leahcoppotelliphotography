import type { Metadata, Viewport } from "next";
import { Playfair_Display, Archivo_Narrow, Reenie_Beanie, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const archivo = Archivo_Narrow({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const reenie = Reenie_Beanie({
  subsets: ["latin"],
  variable: "--font-reenie",
  display: "swap",
  weight: ["400"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Leah Coppotelli Photography | Philadelphia Wedding Photographer",
    template: "%s | Leah Coppotelli Photography",
  },
  description:
    "Inclusive wedding and portrait photography for nontraditional, unapologetic folks. Philadelphia-based, serving PA, NJ & NY.",
  keywords: [
    "wedding photographer Philadelphia",
    "portrait photographer",
    "inclusive wedding photography",
    "LGBTQ wedding photographer",
    "Pennsylvania wedding photographer",
    "New Jersey wedding photographer",
    "New York wedding photographer",
    "Leah Coppotelli",
    "documentary wedding photography",
  ],
  authors: [{ name: "Leah Coppotelli" }],
  creator: "Leah Coppotelli Photography",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://leahcoppotelli.com",
    siteName: "Leah Coppotelli Photography",
    title: "Leah Coppotelli Photography | Philadelphia Wedding Photographer",
    description:
      "Inclusive wedding and portrait photography for nontraditional, unapologetic folks. Philadelphia-based, serving PA, NJ & NY.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Leah Coppotelli Photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leah Coppotelli Photography",
    description:
      "Inclusive wedding and portrait photography for nontraditional, unapologetic folks.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ee",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${archivo.variable} ${reenie.variable} ${fraunces.variable}`}
    >
      <body className="bg-canvas text-ink antialiased overflow-x-hidden">
        <SmoothScrollProvider>
          <CustomCursor />
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.structuraledge.in"),
  title: "Structural Edge Consultants | SEC | Structural Engineering & Architecture",
  description: "Structural Edge Consultants (SEC) offers premium structural engineering, architectural design, civil consultancy, and safety audit services in Hyderabad and beyond. Built on precision, safety, and innovation.",
  keywords: [
    "Structural Engineering Hyderabad",
    "SEC Engineering",
    "Architectural Design Hyderabad",
    "Civil Consultancy",
    "Structural Safety Audits",
    "Project Management Consultancy",
    "IS Code Compliance",
    "Structural Edge Consultants"
  ],
  authors: [{ name: "Structural Edge Consultants" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.structuraledge.in",
    title: "Structural Edge Consultants (SEC) - The Edge of Engineering Excellence",
    description: "Premium structural engineering, architectural design, and civil consultancy services built on safety, precision, and efficiency.",
    siteName: "Structural Edge Consultants",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Structural Edge Consultants SEC Logo"
      }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-navy selection:bg-orange selection:text-white transition-colors duration-200 relative">
        {/* Global Background Watermark */}
        <div className="fixed inset-0 pointer-events-none z-[-1] flex items-center justify-center overflow-hidden">
          <div 
            className="w-[150vw] h-[150vw] sm:w-[80vw] sm:h-[80vw] max-w-[1000px] max-h-[1000px] opacity-[0.04] bg-center bg-no-repeat bg-contain grayscale mix-blend-multiply"
            style={{ backgroundImage: "url('/logo.jpg')" }}
          />
        </div>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}

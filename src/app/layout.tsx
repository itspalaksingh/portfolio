import "./globals.css";
import { Sora } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../Component/Header/Header";
import Footer from "../Component/Footer/Footer";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

export const metadata = {
  metadataBase: new URL("https://portfolio-five-zeta-hk4c8tu2dc.vercel.app"),
  title: {
    default: "Palak | Web Developer & UX Designer",
    template: "%s | Palak Portfolio",
  },
  description:
    "I'm Palak, a passionate Web Developer and UX Designer creating modern, responsive, and user-friendly websites.",
  keywords: [
    "Palak",
    "Palak Singh",
    "Web Developer",
    "UX Designer",
    "Frontend Developer",
    "Portfolio",
    "React Developer",
    "Next.js Developer",
    "Responsive Web Design",
    "UI UX Designer",
  ],
  authors: [{ name: "Palak Singh" }],
  creator: "Palak Singh",
  publisher: "Palak Singh",
  category: "portfolio",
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
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Palak | Web Developer & UX Designer",
    description: "Portfolio of Palak - Web Developer & UX Designer.",
    url: "/",
    siteName: "Palak Portfolio",
    images: [
      {
        url: "/image.png",
        width: 1200,
        height: 630,
        alt: "Palak portfolio preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Palak | Web Developer & UX Designer",
    description: "Portfolio of Palak - Web Developer & UX Designer.",
    images: ["/image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={sora.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

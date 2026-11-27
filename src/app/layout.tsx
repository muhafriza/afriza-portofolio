import "./globals.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://muhafriza.github.io"),
  title: {
    default: "Muhammad Afriza | Web & Mobile Application Developer",
    template: "%s | Muhammad Afriza",
  },
  description:
    "Portofolio profesional Muhammad Afriza, Fresh Graduate Diploma 3 Manajemen Informatika Politeknik Astra (IPK 3,58/4,00). Berpengalaman mengembangkan aplikasi web dan mobile menggunakan Laravel, React.js, ASP.NET Core, Java Spring Boot, dan Angular.",
  keywords: [
    "Muhammad Afriza",
    "Web Developer",
    "Mobile Developer",
    "Software Engineer",
    "Full Stack Developer",
    "Politeknik Astra",
    "Laravel",
    "React.js",
    "ASP.NET Core",
    "Java Spring Boot",
    "Angular",
    "Portofolio Muhammad Afriza",
  ],
  authors: [{ name: "Muhammad Afriza", url: "https://github.com/muhafriza" }],
  creator: "Muhammad Afriza",
  publisher: "Muhammad Afriza",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://muhafriza.github.io",
    siteName: "Portofolio Muhammad Afriza",
    title: "Muhammad Afriza | Web & Mobile Application Developer",
    description:
      "Fresh Graduate D3 Manajemen Informatika Politeknik Astra (IPK 3,58/4,00). Spesialisasi pengembangan aplikasi web & mobile (Laravel, React, ASP.NET Core, Spring Boot).",
    images: [
      {
        url: "/images/profile/avatar.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Afriza - Web & Mobile Application Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Afriza | Web & Mobile Application Developer",
    description:
      "Fresh Graduate D3 Manajemen Informatika Politeknik Astra (IPK 3,58/4,00). Portofolio rekayasa perangkat lunak web dan mobile.",
    images: ["/images/profile/avatar.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f7f6",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth" suppressHydrationWarning>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-zinc-900 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-zinc-100 dark:focus:text-zinc-950"
        >
          Lompat ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}

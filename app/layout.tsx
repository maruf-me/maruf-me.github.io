// import type React from "react";
// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { ThemeProvider } from "@/components/theme-provider";
// import { Toaster } from "@/components/ui/toaster";
// import { assets, information } from "@/data";

// const inter = Inter({ subsets: ["latin"] });

// const { name, position, url, description, github, linkedin, facebook } =
//   information;

// export const metadata: Metadata = {
//   title: `${name} - ${position}`,
//   description,
//   keywords: [
//     "Frontend Developer",
//     "React.js",
//     "Next.js",
//     "TypeScript",
//     "Tailwind CSS",
//     "Web Development",
//   ],
//   authors: [{ name }],
//   creator: name,
//   icons: {
//     icon: assets.logo,
//     shortcut: assets.logo,
//     apple: assets.logo,
//   },
//   openGraph: {
//     type: "website",
//     locale: "en_US",
//     url: url,
//     title: `${name} - ${position}`,
//     description:
//       "Passionate Frontend Developer specializing in React.js, Next.js, and modern web technologies.",
//     siteName: "MD Maruf Hossain Portfolio",
//     images: [
//       {
//         url: assets.me, // Best: use a specific OG image (1200x630)
//         width: 1200,
//         height: 630,
//         alt: "Marufme Open Graph Image",
//       },
//     ],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: `${name} - ${position}`,
//     description:
//       "Passionate Frontend Developer specializing in React.js, Next.js, and modern web technologies.",
//     images: [assets.me],
//   },
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },
//   generator: "custom development",
// };

// const jsonLd = {
//   "@context": "https://schema.org",
//   "@type": "Person",
//   name,
//   jobTitle: position,
//   description:
//     "Passionate Frontend Developer specializing in React.js, Next.js, and modern web technologies.",
//   url,
//   sameAs: [github, linkedin, facebook],
//   knowsAbout: [
//     "React.js",
//     "Next.js",
//     "TypeScript",
//     "Tailwind CSS",
//     "Framer Motion",
//     "REST APIs",
//     "Frontend Development",
//     "Web Development",
//   ],
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//         />
//       </head>
//       <body className={inter.className}>
//         <ThemeProvider
//           attribute="class"
//           defaultTheme="dark"
//           enableSystem
//           disableTransitionOnChange
//         >
//           {children}
//           <Toaster />
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }

import type { Metadata } from "next";
import type React from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { assets, information } from "@/data";
import { StructuredData } from "@/components/structured-data";

const inter = Inter({ subsets: ["latin"] });

const {
  name,
  position,
  url,
  github,
  linkedin,
  facebook,
  description,
  email,
  phone,
} = information;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: `${name} - ${position}`,
    template: `%s | ${name}`,
  },
  description,
  keywords: [
    "Frontend Developer",
    "React Developer",
    "Next.js Portfolio",
    "TypeScript Developer",
    "Tailwind CSS",
    "Modern Web Development",
    "Framer Motion",
    "Web Performance",
  ],
  authors: [{ name }],
  creator: name,
  publisher: name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "technology",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url,
    title: `${name} - ${position}`,
    description,
    siteName: `${name} Portfolio`,
    images: [
      {
        url: assets.me,
        width: 1200,
        height: 630,
        alt: `${name} - ${position}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@marufme", // optional, if you use Twitter
    creator: "@marufme",
    title: `${name} - ${position}`,
    description,
    images: [assets.me],
  },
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
  verification: {
    google: "4_vzzd5yJKc9V-rAkDquTiQ9a2uLj_zBvc1pwb9f7M0",
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
  },
  alternates: {
    canonical: url,
  },
  icons: {
    icon: assets.logo,
    shortcut: assets.logo,
    apple: assets.logo,
  },
  generator: "Next.js, TypeScript, Tailwind",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  jobTitle: position,
  url,
  email: `mailto:${email}`,
  telephone: phone,
  sameAs: [github, linkedin, facebook],
  description,
  image: assets.me,
  knowsAbout: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Frontend Development",
    "Responsive Web Design",
    "Web Performance",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Your University Name",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "BD",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href={assets.logo} />
        <link rel="apple-touch-icon" href={assets.logo} />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#030712" />
        <meta name="msapplication-TileColor" content="#030712" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <StructuredData />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

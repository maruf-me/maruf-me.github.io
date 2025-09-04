"use client";

import Script from "next/script";
import { information } from "@/data";

const { name, url, description, github, linkedin, facebook } = information;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  url,
  image: `${url}icon-512x512.png`, // replace with your real profile image if available
  sameAs: [github, linkedin, facebook],
  jobTitle: "Frontend Developer",
  description,
  worksFor: {
    "@type": "Organization",
    name: "Self-employed",
  },
  knowsAbout: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Web Performance",
    "Frontend Development",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name,
  url,
  description,
  publisher: {
    "@type": "Person",
    name,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${url}?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${url}#home`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Skills",
      item: `${url}#skills`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Projects",
      item: `${url}#projects`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "About",
      item: `${url}#about`,
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Contact",
      item: `${url}#contact`,
    },
  ],
};

// Optional: FAQ Schema — include only if you show FAQs
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What technologies do you specialize in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "I specialize in modern frontend technologies including React.js, Next.js, TypeScript, Tailwind CSS, and web animation frameworks like Framer Motion.",
      },
    },
    {
      "@type": "Question",
      name: "Are you available for freelance or full-time opportunities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, I'm open to both freelance and full-time frontend development opportunities. Feel free to contact me.",
      },
    },
  ],
};

export function StructuredData() {
  return (
    <>
      <Script
        id="person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

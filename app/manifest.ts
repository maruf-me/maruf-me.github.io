import { assets, information } from "@/data";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${information.name} - ${information.position}`,
    short_name: information.name.split(" ")[0], // e.g., "Maruf"
    description: information.description,
    start_url: "/",
    display: "standalone",
    background_color: "#030712", // dark theme
    theme_color: "#030712",
    orientation: "portrait-primary",
    categories: ["portfolio", "technology", "web"],
    lang: "en",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: assets.logo, //"/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

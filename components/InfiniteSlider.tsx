"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import React from "react";
import { cn } from "@/lib/utils";

const skillIcons = [
  "devicon:react",
  "devicon:nextjs",
  "devicon:vuejs",
  "devicon:redux",
  "devicon:typescript",
  "devicon:javascript",
  "devicon:tailwindcss",
  "devicon:html5",
  "devicon:css3",
  "devicon:sass",
  "devicon:bootstrap",
  "devicon:antdesign",
  "devicon:materialui",
  "devicon:nodejs",
  "devicon:express",
  "devicon:mongodb",
  "devicon:firebase",
  "devicon:docker",
  "devicon:git",
  "devicon:github",
  "devicon:gitlab",
  "devicon:heroku",
  "devicon:vercel",
  "devicon:netlify",
  "devicon:figma",
  "devicon:vscode",
  "devicon:postman",
  "devicon:python",
];

// Duplicate the icons to enable seamless loop
const repeatedIcons = [...skillIcons, ...skillIcons];

export default function InfiniteSlider() {
  return (
    <div className="overflow-hidden w-full py-4 ">
      <motion.div
        className="flex gap-4 w-max"
        initial={{ x: 0 }}
        animate={{ x: "-50%" }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "linear",
        }}
      >
        {repeatedIcons.map((icon, index) => (
          <div
            key={index}
            className={cn(
              "relative transform-gpu overflow-hidden rounded-lg",
              "before:absolute before:inset-0 before:bg-[radial-gradient(var(--spotlight-size)_circle_at_var(--x)_var(--y),var(--spotlight-color-stops))]",
              "bg-white dark:bg-transparent", // Light background for light theme
              "shadow-lg dark:shadow-none" // Optional shadow for light mode
            )}
          >
            {/* Top border gradient */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/50" />

            {/* Overlay top fade */}
            <div className="absolute inset-x-0 bottom-0 top-0 rounded-t-lg bg-gradient-to-b from-black/5 to-transparent dark:from-white/20" />

            {/* Inner background */}
            <div className="absolute inset-px rounded-lg bg-white dark:bg-blue-950/80" />

            {/* Spotlight background */}
            <div className="absolute inset-0 bg-[radial-gradient(40%_128px_at_50%_0%,theme(backgroundColor.black/5%),transparent)] dark:bg-[radial-gradient(40%_128px_at_50%_0%,theme(backgroundColor.white/5%),transparent)]" />

            {/* Content */}
            <div className="relative flex h-full flex-col">
              <div className="p-4">
                <Icon
                  icon={icon}
                  className="text-black dark:text-white text-3xl sm:text-4xl transition duration-300"
                />
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

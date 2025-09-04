"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import InfiniteSlider from "./InfiniteSlider";
import { featureList } from "@/data";
import { Icon } from "@iconify/react";

// const skills = [
//   {
//     name: "React.js",
//     icon: "⚛️",
//     description: "Building interactive UIs with hooks and modern patterns",
//   },
//   {
//     name: "Next.js",
//     icon: "▲",
//     description: "Full-stack React framework with SSR and SSG",
//   },
//   {
//     name: "TypeScript",
//     icon: "📘",
//     description: "Type-safe JavaScript for better development experience",
//   },
//   {
//     name: "Tailwind CSS",
//     icon: "🎨",
//     description: "Utility-first CSS framework for rapid UI development",
//   },
//   {
//     name: "Framer Motion",
//     icon: "🎭",
//     description: "Production-ready motion library for React",
//   },
//   {
//     name: "REST APIs",
//     icon: "🔌",
//     description: "Integrating and consuming RESTful web services",
//   },
// ];

export function SkillsSection() {
  return (
    <section id="skills" className="pb-20 pt-12 bg-muted/30">
      <InfiniteSlider />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Skills & Technologies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to
            life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureList.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="h-full"
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-1 sm:mb-3">
                    <Icon
                      key={index}
                      icon={skill.icon}
                      className="text-blue-500 text-5xl transition duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
                  <p className="text-muted-foreground">{skill.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

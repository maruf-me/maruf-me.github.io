"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";
import { projects } from "@/data";
import Link from "next/link";

// const projects = [
//   {
//     title: "E-Commerce Platform",
//     description:
//       "A full-featured e-commerce platform built with Next.js, featuring product catalog, shopping cart, and payment integration.",
//     image: "/placeholder.svg?height=300&width=500&text=E-Commerce+Platform",
//     technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
//     githubUrl: "https://github.com",
//     liveUrl: "https://example.com",
//   },
//   {
//     title: "Task Management App",
//     description:
//       "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
//     image: "/placeholder.svg?height=300&width=500&text=Task+Management+App",
//     technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
//     githubUrl: "https://github.com",
//     liveUrl: "https://example.com",
//   },
//   {
//     title: "Weather Dashboard",
//     description:
//       "A responsive weather dashboard that displays current weather conditions and forecasts with beautiful animations and charts.",
//     image: "/placeholder.svg?height=300&width=500&text=Weather+Dashboard",
//     technologies: ["React", "Chart.js", "OpenWeather API", "Framer Motion"],
//     githubUrl: "https://github.com",
//     liveUrl: "https://example.com",
//   },
// ]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and
            experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="h-full group"
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <CardHeader className="relative group-hover:text-blue-500">
                  <h3 className="text-xl font-semibold line-clamp-1">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={project.title}
                    >
                      <ExternalLink
                        size={24}
                        aria-hidden="true"
                        className="inline text-blue-500 mr-3 mb-1"
                      />
                      {project.title}
                      <span className="sr-only">Visit {project.title}</span>
                    </a>
                  </h3>
                </CardHeader>
                <CardContent className="flex flex-col justify-between">
                  <article className="space-y-4">
                    <p className="text-muted-foreground line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </article>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

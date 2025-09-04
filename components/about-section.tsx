"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { assets } from "@/data";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get to know more about my journey and passion for web development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-7 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="relative w-full max-w-md mx-auto lg:mx-0">
              <Image
                width={400}
                height={400}
                src={assets.me}
                alt="MD Maruf Hossain working"
                className="rounded-lg shadow-lg"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 lg:col-span-4"
          >
            <div className="prose prose-lg dark:prose-invert max-w-none sm:text-justify">
              <p className="text-base lg:text-lg leading-relaxed">
                I'm a passionate Frontend Developer with over 4 years of
                experience in creating beautiful, responsive, and user-friendly
                web applications. My journey in web development started with a
                curiosity about how websites work, and it has evolved into a
                deep passion for crafting exceptional digital experiences.
              </p>

              <p className="text-base lg:text-lg leading-relaxed py-3">
                I specialize in React.js and Next.js, and I'm constantly
                learning new technologies to stay current with the ever-evolving
                web development landscape. I believe in writing clean,
                maintainable code and following best practices to deliver
                high-quality solutions.
              </p>

              <p className="text-base lg:text-lg leading-relaxed">
                When I'm not coding, you can find me exploring new technologies,
                contributing to open-source projects.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">4+</div>
                  <div className="text-sm text-muted-foreground">
                    Years Experience
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">10+</div>
                  <div className="text-sm text-muted-foreground">
                    Projects Completed
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

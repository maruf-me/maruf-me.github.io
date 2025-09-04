"use client"

import { motion } from "framer-motion"

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-muted/30 py-8"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-muted-foreground">© {new Date().getFullYear()} MD Maruf Hossain. All rights reserved.</p>
          <p className="text-sm text-muted-foreground mt-2">Built with Next.js, Tailwind CSS, and ❤️</p>
        </div>
      </div>
    </motion.footer>
  )
}

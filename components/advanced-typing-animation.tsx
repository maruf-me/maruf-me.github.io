"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface AdvancedTypingAnimationProps {
  roles: string[]
  staticText?: string
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
  className?: string
  showCursor?: boolean
  cursorStyle?: string
}

export function AdvancedTypingAnimation({
  roles,
  staticText = "I'm a",
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
  className = "",
  showCursor = true,
  cursorStyle = "text-primary",
}: AdvancedTypingAnimationProps) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [showText, setShowText] = useState(true)

  useEffect(() => {
    const currentRole = roles[currentRoleIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting && currentText === currentRole) {
          // Finished typing, pause then start deleting
          setTimeout(() => setIsDeleting(true), pauseDuration)
        } else if (isDeleting && currentText === "") {
          // Finished deleting, move to next role
          setIsDeleting(false)
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
        } else if (isDeleting) {
          // Continue deleting
          setCurrentText(currentRole.substring(0, currentText.length - 1))
        } else {
          // Continue typing
          setCurrentText(currentRole.substring(0, currentText.length + 1))
        }
      },
      isDeleting ? deletingSpeed : typingSpeed,
    )

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentRoleIndex, roles, typingSpeed, deletingSpeed, pauseDuration])

  return (
    <div className={`flex items-center ${className}`}>
      <span className="text-muted-foreground mr-3">{staticText}</span>
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.span
            key={currentText}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="text-primary font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
          >
            {currentText}
          </motion.span>
        </AnimatePresence>
        {showCursor && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className={`ml-1 ${cursorStyle}`}
          >
            |
          </motion.span>
        )}
      </div>
    </div>
  )
}

"use client"

import { motion } from "framer-motion"
import { useEffect } from "react"

export default function CraftingScreen({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDone?.()
    }, 3000) // show for 3 seconds
    return () => clearTimeout(timer)
  }, [onDone])

  // floating hearts/sparkles
  const decorations = ["💖", "✨", "💕", "🌸"]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center min-h-screen bg-pink-50"
    >
      <motion.h1
        className="text-3xl md:text-4xl font-bold text-pink-600 drop-shadow text-center"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Crafting your special moment ✨
      </motion.h1>

      {/* Cute loading bar */}
      <motion.div
        className="w-64 h-3 bg-pink-200 rounded-full mt-6 overflow-hidden relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="h-full bg-pink-500 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />

        {/* Floating decorations */}
        {decorations.map((icon, i) => (
          <motion.span
            key={i}
            className="absolute text-xl"
            style={{ left: `${20 + i * 15}%`, bottom: "-1.5rem" }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -40, opacity: 1 }}
            transition={{
              duration: 4,
              delay: i * 0.5,
              repeat: Infinity,
              repeatDelay: 1,
              ease: "easeOut",
            }}
          >
            {icon}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  )
}

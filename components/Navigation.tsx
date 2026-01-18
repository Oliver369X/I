'use client'

import { motion } from 'framer-motion'

export default function Navigation() {
  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo / Nombre */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-text-secondary/60 tracking-wider uppercase">
            Interactive memory map
          </span>
        </div>

        {/* Tagline */}
        <div className="hidden md:block">
          <p className="text-xs text-text-secondary/40 tracking-wide">
            entering someone&apos;s mind as an interactive experience
          </p>
        </div>

        {/* Links mínimos */}
        <div className="flex items-center gap-6">
          <a 
            href="mailto:contact@diegooliver.dev" 
            className="text-xs text-text-secondary/60 hover:text-text-primary transition-colors duration-300 tracking-wider uppercase"
          >
            Contact
          </a>
        </div>
      </div>
    </motion.nav>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MemoryNode } from '@/lib/types'

interface MemoryPanelProps {
  memory: MemoryNode | null
  isOpen: boolean
  onClose: () => void
}

type TabType = 'story' | 'tech' | 'learnings'

export default function MemoryPanel({ memory, isOpen, onClose }: MemoryPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('story')

  // Reset tab cuando cambia la memoria
  useEffect(() => {
    setActiveTab('story')
  }, [memory?.id])

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const tabs: { id: TabType; label: string }[] = [
    { id: 'story', label: 'Historia' },
    { id: 'tech', label: 'Técnica' },
    { id: 'learnings', label: 'Learnings' },
  ]

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      project: 'Proyecto',
      learning: 'Aprendizaje',
      talk: 'Charla',
      meta: 'Meta',
    }
    return labels[type] || type
  }

  return (
    <AnimatePresence>
      {isOpen && memory && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.aside
            className="fixed right-0 top-0 bottom-0 w-full md:w-[480px] lg:w-[540px] bg-bg-secondary/95 backdrop-blur-xl z-50 overflow-hidden flex flex-col"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Barra luminosa lateral */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-white/30 via-white/10 to-transparent" />

            {/* Header */}
            <div className="p-6 md:p-8 border-b border-line-color/30">
              <div className="flex items-start justify-between">
                <div className="flex-1 pr-4">
                  <span className="text-xs text-text-secondary uppercase tracking-wider mb-2 block">
                    [{getTypeLabel(memory.type)}]
                  </span>
                  <h2 className="text-2xl md:text-3xl font-light text-text-primary">
                    {memory.label}
                  </h2>
                  <p className="text-sm text-text-secondary mt-2 italic">
                    &quot;{memory.short}&quot;
                  </p>
                </div>
                
                {/* Botón cerrar */}
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors rounded-full hover:bg-white/5"
                  aria-label="Cerrar panel"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 mt-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 text-sm transition-all duration-200 rounded ${
                      activeTab === tab.id
                        ? 'bg-white/10 text-text-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                    }`}
                  >
                    [{tab.label}]
                  </button>
                ))}
              </div>
            </div>

            {/* Contenido */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === 'story' && (
                    <div className="prose prose-invert prose-sm max-w-none">
                      {memory.sections.story.split('\n\n').map((paragraph, i) => (
                        <p key={i} className="text-text-primary/90 leading-relaxed mb-4">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}

                  {activeTab === 'tech' && (
                    <div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {memory.sections.tech.split(' • ').map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 bg-white/5 border border-line-color/30 rounded text-sm text-text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <p className="text-text-secondary/70 text-sm">
                        Stack y tecnologías utilizadas en este proyecto/área.
                      </p>
                    </div>
                  )}

                  {activeTab === 'learnings' && (
                    <ul className="space-y-4">
                      {memory.sections.learnings.map((learning, i) => (
                        <li 
                          key={i} 
                          className="flex items-start gap-3 text-text-primary/90"
                        >
                          <span className="text-text-secondary mt-1 text-xs">→</span>
                          <span className="leading-relaxed">{learning}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer con links */}
            <div className="p-6 md:p-8 border-t border-line-color/30">
              <div className="flex gap-4">
                <a 
                  href="#" 
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  [Ver proyecto →]
                </a>
                <a 
                  href="#" 
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  [GitHub →]
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

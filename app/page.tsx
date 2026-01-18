'use client'

import { useState } from 'react'
import MemoryMap from '@/components/MemoryMap'
import MemoryPanel from '@/components/MemoryPanel'
import Navigation from '@/components/Navigation'
import { getMemoryById } from '@/data/memories'
import { MemoryNode } from '@/lib/types'

export default function Home() {
  const [selectedMemory, setSelectedMemory] = useState<MemoryNode | null>(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)

  const handleNodeClick = (nodeId: string) => {
    const memory = getMemoryById(nodeId)
    if (memory) {
      setSelectedMemory(memory)
      setIsPanelOpen(true)
    }
  }

  const handleClosePanel = () => {
    setIsPanelOpen(false)
    setTimeout(() => setSelectedMemory(null), 300)
  }

  return (
    <main className="relative w-full h-screen overflow-hidden">
      <Navigation />
      
      {/* Header central - muy sutil, detrás de todo */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-0 pointer-events-none select-none opacity-[0.03]">
        <h1 className="text-[12rem] md:text-[16rem] font-extralight tracking-tighter text-text-primary">
          mind
        </h1>
      </div>

      {/* Mapa de memorias */}
      <MemoryMap onNodeClick={handleNodeClick} />

      {/* Panel de detalle */}
      <MemoryPanel 
        memory={selectedMemory} 
        isOpen={isPanelOpen} 
        onClose={handleClosePanel} 
      />

      {/* Indicador de interacción */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center z-10 pointer-events-none">
        <p className="text-xs text-text-secondary/50 tracking-wider">
          scroll to zoom • drag to explore • click nodes to discover
        </p>
      </div>

      {/* Código identificador estilo terminal */}
      <div className="absolute top-6 right-6 z-10 pointer-events-none">
        <span className="text-xs text-text-secondary/40 font-mono">#0505</span>
      </div>
    </main>
  )
}

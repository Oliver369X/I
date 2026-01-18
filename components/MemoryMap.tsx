'use client'

import { useCallback, useRef, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { graphData } from '@/data/memories'
import { GraphNode } from '@/lib/types'

// Dynamic import para evitar SSR issues con canvas
const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="animate-pulse text-text-secondary/50">Loading neural map...</div>
    </div>
  ),
})

interface MemoryMapProps {
  onNodeClick: (nodeId: string) => void
}

export default function MemoryMap({ onNodeClick }: MemoryMapProps) {
  const fgRef = useRef<any>(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    
    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  // Configurar la simulación después de montar
  useEffect(() => {
    if (fgRef.current) {
      // Configurar fuerzas del grafo para mejor distribución
      fgRef.current.d3Force('charge')?.strength(-300)
      fgRef.current.d3Force('link')?.distance(150)
      fgRef.current.d3Force('center')?.strength(0.1)
      
      // Zoom inicial
      setTimeout(() => {
        fgRef.current?.zoomToFit(600, 80)
      }, 800)
    }
  }, [isClient])

  const handleNodeClick = useCallback((node: any) => {
    onNodeClick(node.id)
    
    // Centrar en el nodo clickeado
    if (fgRef.current) {
      fgRef.current.centerAt(node.x, node.y, 500)
      fgRef.current.zoom(2, 500)
    }
  }, [onNodeClick])

  const handleNodeHover = useCallback((node: any) => {
    setHoveredNode(node?.id || null)
    document.body.style.cursor = node ? 'pointer' : 'grab'
  }, [])

  // Renderizado personalizado de nodos
  const paintNode = useCallback((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
    // Verificar que las coordenadas existan
    if (node.x === undefined || node.y === undefined) return
    
    const x = node.x as number
    const y = node.y as number
    const label = node.label
    const isHovered = hoveredNode === node.id
    const isCenter = node.id === 'diego'
    
    // Tamaño base del nodo
    const baseSize = node.val || 10
    const size = isHovered ? baseSize * 1.2 : baseSize
    
    // Animación de respiración para el nodo central
    const breatheFactor = isCenter ? 1 + 0.05 * Math.sin(Date.now() / 1000) : 1
    const finalSize = size * breatheFactor

    // Glow effect
    if (isHovered || isCenter) {
      const glowSize = finalSize * 2
      const gradient = ctx.createRadialGradient(
        x, y, finalSize * 0.5,
        x, y, glowSize
      )
      gradient.addColorStop(0, isCenter ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.2)')
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
      
      ctx.beginPath()
      ctx.arc(x, y, glowSize, 0, 2 * Math.PI)
      ctx.fillStyle = gradient
      ctx.fill()
    }

    // Círculo exterior (borde)
    ctx.beginPath()
    ctx.arc(x, y, finalSize, 0, 2 * Math.PI)
    ctx.strokeStyle = isHovered ? '#FFFFFF' : '#555555'
    ctx.lineWidth = isCenter ? 2 : 1
    ctx.stroke()

    // Círculo interior (relleno)
    ctx.beginPath()
    ctx.arc(x, y, finalSize * 0.85, 0, 2 * Math.PI)
    ctx.fillStyle = isCenter ? '#0D0D0D' : '#0A0A0A'
    ctx.fill()

    // Texto del label
    const fontSize = Math.max(10, 12 / globalScale)
    ctx.font = `${isCenter ? '500' : '400'} ${isCenter ? fontSize * 1.2 : fontSize}px Inter, system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = isHovered ? '#FFFFFF' : (isCenter ? '#F5F5F5' : '#CCCCCC')
    
    // Siempre mostrar texto debajo del nodo excepto el central
    if (isCenter) {
      ctx.fillText(label, x, y)
    } else {
      ctx.fillText(label, x, y + finalSize + 14)
    }

    // Mostrar frase corta en hover
    if (isHovered && node.short && !isCenter) {
      ctx.font = `300 ${fontSize * 0.85}px Inter, system-ui, sans-serif`
      ctx.fillStyle = '#888888'
      ctx.fillText(node.short, x, y + finalSize + 28)
    }
  }, [hoveredNode])

  // Renderizado de links
  const paintLink = useCallback((link: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
    const sourceNode = link.source
    const targetNode = link.target
    
    if (!sourceNode || !targetNode) return
    if (sourceNode.x === undefined || sourceNode.y === undefined) return
    if (targetNode.x === undefined || targetNode.y === undefined) return

    const isConnectedToHovered = hoveredNode === sourceNode.id || hoveredNode === targetNode.id
    
    ctx.beginPath()
    ctx.moveTo(sourceNode.x, sourceNode.y)
    ctx.lineTo(targetNode.x, targetNode.y)
    
    ctx.strokeStyle = isConnectedToHovered ? 'rgba(255, 255, 255, 0.4)' : 'rgba(80, 80, 80, 0.3)'
    ctx.lineWidth = isConnectedToHovered ? 1.5 : 0.5
    ctx.stroke()
  }, [hoveredNode])

  if (!isClient) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-bg-primary">
        <div className="animate-pulse text-text-secondary/50">Initializing...</div>
      </div>
    )
  }

  return (
    <div className="force-graph-container w-full h-full">
      <ForceGraph2D
        ref={fgRef}
        graphData={graphData}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="#050505"
        nodeRelSize={6}
        nodeCanvasObject={paintNode}
        nodePointerAreaPaint={(node, color, ctx) => {
          ctx.beginPath()
          ctx.arc(node.x!, node.y!, (node as GraphNode).val * 1.5, 0, 2 * Math.PI)
          ctx.fillStyle = color
          ctx.fill()
        }}
        linkCanvasObject={paintLink}
        onNodeClick={handleNodeClick}
        onNodeHover={handleNodeHover}
        enableZoomInteraction={true}
        enablePanInteraction={true}
        enableNodeDrag={true}
        cooldownTicks={100}
        d3AlphaDecay={0.02}
        d3VelocityDecay={0.3}
      />
    </div>
  )
}

import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; vx: number; vy: number }
type Pulse = { a: number; b: number; t: number }

const LINK_DISTANCE = 150

export default function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let nodes: Node[] = []
    let pulses: Pulse[] = []
    let width = 0
    let height = 0
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, (width * height) / 16000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }))
      pulses = []
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const light = document.documentElement.dataset.theme === 'light'
      const link = light ? '79, 91, 213' : '139, 156, 255'
      const pulse = light ? '12, 155, 108' : '124, 245, 196'
      const node = light ? 'rgba(79, 91, 213, 0.45)' : 'rgba(200, 208, 255, 0.55)'

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
      }

      const links: [number, number][] = []
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y)
          if (d < LINK_DISTANCE) {
            links.push([i, j])
            ctx.strokeStyle = `rgba(${link}, ${(light ? 0.22 : 0.16) * (1 - d / LINK_DISTANCE)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }
      }

      if (links.length && pulses.length < 6 && Math.random() < 0.04) {
        const [a, b] = links[Math.floor(Math.random() * links.length)]
        pulses.push({ a, b, t: 0 })
      }
      pulses = pulses.filter((p) => {
        p.t += 0.012
        const A = nodes[p.a]
        const B = nodes[p.b]
        if (!A || !B || p.t >= 1) return false
        const x = A.x + (B.x - A.x) * p.t
        const y = A.y + (B.y - A.y) * p.t
        ctx.fillStyle = `rgba(${pulse}, 0.9)`
        ctx.shadowColor = `rgba(${pulse}, 0.8)`
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
        return true
      })

      for (const n of nodes) {
        ctx.fillStyle = node
        ctx.beginPath()
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduceMotion) frame = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="network-canvas" aria-hidden />
}

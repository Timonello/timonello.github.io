import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'
import { appearance, circuitPoints, slides } from './media-data'
import { useActiveBreakpoint } from './breakpoint'

const motionQuery = '(prefers-reduced-motion: reduce)'
const subscribe = (callback: () => void) => {
  const query = window.matchMedia(motionQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia(motionQuery).matches, () => true)

export function SiteVideo({ src, poster, label, crop }: {
  src: string
  poster: string
  label: string
  crop?: [number, number, number, number]
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => setPlaying(false))
      else video.pause()
    })
    observer.observe(video.parentElement!)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [reduced, src])
  const [x, y, width, height] = crop ?? [0, 0, 1, 1]
  return <span className="pointer-events-none absolute inset-0 block overflow-hidden rounded-[inherit]">
    <img src={poster} alt={label} className="absolute inset-0 size-full object-cover" />
    {!reduced && <video ref={ref} aria-hidden="true" muted loop playsInline preload="none" src={src}
      onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)}
      className={`absolute max-w-none ${crop ? 'object-fill' : 'object-cover'}`}
      style={{ left: `${-x / width * 100}%`, top: `${-y / height * 100}%`, width: `${100 / width}%`, height: `${100 / height}%`, visibility: playing ? 'visible' : 'hidden' }} />}
  </span>
}

export function useAppearance(root: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion()
  const { width } = useActiveBreakpoint()
  useEffect(() => {
    if (!root.current || reduced) return
    const animations: Animation[] = []
    const animate = (node: HTMLElement) => {
      const style = appearance[node.dataset.nodeId!]
      const transform = getComputedStyle(node).transform
      const existing = transform === 'none' ? '' : ` ${transform}`
      animations.push(node.animate([
        { opacity: style.opacity, transform: `translate(${style.x}px, ${style.y}px)${existing}` },
        { opacity: 1, transform },
      ], { duration: style.duration, delay: style.delay, easing: style.easing ? `cubic-bezier(${style.easing.join(',')})` : 'ease-out' }))
    }
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) if (isIntersecting) {
        observer.unobserve(target)
        animate(target as HTMLElement)
      }
    })
    for (const node of root.current.querySelectorAll<HTMLElement>('[data-node-id]')) {
      const style = appearance[node.dataset.nodeId!]
      if (style?.onLoad) animate(node)
      else if (style) observer.observe(node)
    }
    return () => {
      observer.disconnect()
      animations.forEach(animation => animation.cancel())
    }
  }, [reduced, root, width])
}

export function scrollToNode(id: string) {
  const target = document.querySelector<HTMLElement>(`[data-node-id="${id}"]`)
  if (!target) return
  target.tabIndex = -1
  target.focus({ preventScroll: true })
  target.scrollIntoView({ behavior: window.matchMedia(motionQuery).matches ? 'instant' : 'smooth' })
}

const words = ['Charts', 'Tables', 'Diagrams', 'Forms', 'Dashboards', 'Legacy Tools']
export function Charts() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % words.length), 2500)
    return () => window.clearInterval(timer)
  }, [reduced])
  return <span className="font-montserrat inline-flex items-center gap-2 text-[18px] leading-[1.5] font-bold whitespace-nowrap">
    <span key={index} className="inline-flex items-center gap-2 motion-safe:animate-word">{words[index]} <span aria-hidden="true" className="grid size-[14px] place-items-center rounded-full bg-[#242424] text-[12px] leading-none text-white">✓</span></span>
  </span>
}

export function Circuit() {
  const [cycle, setCycle] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => setCycle(i => i + 1), 3400)
    return () => window.clearInterval(timer)
  }, [reduced])
  if (reduced) return null
  return <svg aria-hidden="true" className="pointer-events-none absolute inset-0 m-auto size-full max-w-[360px]" viewBox="0 0 1200 1000">
    {[0, 1, 2].map(i => {
      const [cx, cy] = circuitPoints[(cycle * 11 + i * 23) % circuitPoints.length]
      return <g key={`${cycle}-${i}`} className="animate-circuit" style={{ animationDelay: `${i * 300}ms` }}>
        <circle cx={cx} cy={cy} r="15" fill="#3b82f6" opacity=".28" />
        <circle cx={cx} cy={cy} r="7" fill="#3b82f6" />
      </g>
    })}
  </svg>
}

export function Metric({ value, from = 0, suffix = '' }: { value: number; from?: number; suffix?: string }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)
  useEffect(() => {
    const node = ref.current
    if (reduced || !node) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function tick(now: number) {
        const t = Math.min(1, (now - start) / 2000)
        setShown(Math.round(from + (value - from) * (1 - (1 - t) ** 3)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: .5 })
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [from, reduced, value])
  return <span ref={ref} className="font-inter text-[24px] leading-[22px] font-bold whitespace-nowrap text-white" aria-label={`${value}${suffix}`}>{reduced ? value : shown}{suffix}</span>
}

const roundButton = 'grid size-11 cursor-pointer place-items-center rounded-full bg-white text-[22px] text-gray-800 shadow-md hover:bg-gray-100'

export function Carousel() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reduced = useReducedMotion()
  const move = (step: number) => setIndex(i => (i + step + slides.length) % slides.length)
  useEffect(() => {
    if (!playing || hovered || focused || reduced) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % slides.length), 3000)
    return () => window.clearInterval(timer)
  }, [playing, hovered, focused, reduced])
  const slide = slides[index]
  return <section aria-label="Design system examples" aria-roledescription="carousel" className="mx-auto w-full max-w-[1100px]"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocus={() => setFocused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
    onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1) } }}>
    <div className="relative flex aspect-[16/10] min-h-48 items-center justify-center overflow-hidden bg-white px-10 py-4 shadow-xl sm:px-20">
      <img key={slide.src} src={slide.src} alt={slide.title} className="max-h-full max-w-full object-contain motion-safe:animate-word" />
      <button type="button" className={`${roundButton} absolute left-1 top-1/2 -translate-y-1/2 sm:left-4`} aria-label="Previous slide" onClick={() => move(-1)}>‹</button>
      <button type="button" className={`${roundButton} absolute right-1 top-1/2 -translate-y-1/2 sm:right-4`} aria-label="Next slide" onClick={() => move(1)}>›</button>
      {!reduced && <button type="button" className={`${roundButton} absolute right-2 bottom-2 text-[16px]`} aria-label={playing ? 'Pause autoplay' : 'Resume autoplay'} onClick={() => setPlaying(p => !p)}>{playing ? 'Ⅱ' : '▶'}</button>}
    </div>
    <div className="mt-2 flex flex-wrap justify-center">
      {slides.map(({ title }, i) => <button key={title} type="button" aria-label={`Slide ${i + 1}: ${title}`} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} className="grid size-11 cursor-pointer place-items-center"><span className={`h-2 rounded-full ${i === index ? 'w-6 bg-blue-700' : 'w-2 bg-slate-400'}`} /></button>)}
    </div>
  </section>
}

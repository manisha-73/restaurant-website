'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react'
import { galleryDishes } from '@/lib/restaurant'
import { SectionHeading } from './section-heading'

const STEP = 360 / galleryDishes.length

export function Gallery3D() {
  const ringRef = useRef<HTMLDivElement>(null)
  const angle = useRef(0)
  const target = useRef<number | null>(null)
  const hovering = useRef(false)
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null)
  const [playing, setPlaying] = useState(true)
  const [zoomed, setZoomed] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) setPlaying(false)
  }, [])

  useEffect(() => {
    let raf = 0
    const tick = () => {
      if (target.current !== null) {
        const diff = target.current - angle.current
        angle.current += diff * 0.12
        if (Math.abs(diff) < 0.05) {
          angle.current = target.current
          target.current = null
        }
      } else if (playing && !hovering.current && !drag.current && zoomed === null) {
        angle.current -= 0.12
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(calc(var(--orbit) * -1)) rotateX(-6deg) rotateY(${angle.current}deg)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, zoomed])

  const rotate = useCallback((dir: 1 | -1) => {
    const base = target.current ?? angle.current
    target.current = Math.round(base / STEP) * STEP + dir * STEP
  }, [])

  useEffect(() => {
    if (zoomed === null) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null)
      if (e.key === 'ArrowRight') setZoomed((z) => (z === null ? z : (z + 1) % galleryDishes.length))
      if (e.key === 'ArrowLeft') setZoomed((z) => (z === null ? z : (z - 1 + galleryDishes.length) % galleryDishes.length))
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [zoomed])

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-hidden py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading
          id="gallery-title"
          eyebrow="Galleria"
          title={
            <>
              The <em className="text-gilded">rotating</em> table
            </>
          }
          description="Drag to spin, hover to pause, tap any plate to see it up close."
        />
      </div>

      <div
        className="relative mt-16 flex h-[420px] cursor-grab touch-pan-y items-center justify-center select-none [--card-w:11rem] [--orbit:250px] [perspective:1400px] active:cursor-grabbing sm:h-[480px] sm:[--card-w:13rem] sm:[--orbit:340px] lg:h-[540px] lg:[--card-w:16rem] lg:[--orbit:480px]"
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') hovering.current = true
        }}
        onPointerLeave={() => {
          hovering.current = false
          drag.current = null
        }}
        onPointerDown={(e) => {
          target.current = null
          drag.current = { x: e.clientX, start: angle.current, moved: false }
        }}
        onPointerMove={(e) => {
          if (!drag.current) return
          const dx = e.clientX - drag.current.x
          if (Math.abs(dx) > 4) drag.current.moved = true
          angle.current = drag.current.start + dx * 0.3
        }}
        onPointerUp={() => {
          setTimeout(() => {
            drag.current = null
          }, 0)
        }}
      >
        <div aria-hidden className="absolute bottom-10 h-24 w-[70%] rounded-[50%] bg-gold/10 blur-3xl" />
        <div ref={ringRef} className="relative h-[calc(var(--card-w)*1.3)] w-[var(--card-w)] [transform-style:preserve-3d]">
          {galleryDishes.map((d, i) => (
            <button
              key={d.name}
              type="button"
              onClick={() => {
                if (drag.current?.moved) return
                setZoomed(i)
              }}
              aria-label={`Zoom into ${d.name}`}
              className="group absolute inset-0 overflow-hidden rounded-3xl ring-1 ring-gold/25 transition-[box-shadow,ring-color] duration-500 [backface-visibility:hidden] hover:shadow-[0_0_60px_-5px_var(--gold-soft)] hover:ring-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--orbit))` }}
            >
              <Image
                src={d.image}
                alt=""
                fill
                draggable={false}
                sizes="256px"
                className="object-cover transition-transform duration-700 group-hover:scale-115"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 translate-y-full p-5 text-left transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
                <span className="block text-[10px] uppercase tracking-[0.3em] text-gold">No. {i + 1}</span>
                <span className="block font-serif text-xl leading-tight text-foreground lg:text-2xl">{d.name}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <GalleryButton label="Previous dish" onClick={() => rotate(1)}>
          <ChevronLeft className="size-5" />
        </GalleryButton>
        <GalleryButton label={playing ? 'Pause rotation' : 'Play rotation'} onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </GalleryButton>
        <GalleryButton label="Next dish" onClick={() => rotate(-1)}>
          <ChevronRight className="size-5" />
        </GalleryButton>
      </div>

      {zoomed !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={galleryDishes[zoomed].name}
          className="animate-in fade-in fixed inset-0 z-[60] flex items-center justify-center bg-background/85 p-6 backdrop-blur-xl"
          onClick={() => setZoomed(null)}
        >
          <figure
            className="animate-in zoom-in-90 relative w-full max-w-2xl duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-[0_0_120px_-20px_var(--gold-soft)] ring-1 ring-gold/40">
              <Image src={galleryDishes[zoomed].image} alt={galleryDishes[zoomed].name} fill sizes="(min-width: 768px) 672px, 90vw" className="object-cover" />
            </div>
            <figcaption className="mt-6 flex items-center justify-between gap-4">
              <span className="font-serif text-3xl text-foreground md:text-4xl">{galleryDishes[zoomed].name}</span>
              <span className="flex gap-2">
                <GalleryButton label="Previous image" onClick={() => setZoomed((zoomed - 1 + galleryDishes.length) % galleryDishes.length)}>
                  <ChevronLeft className="size-5" />
                </GalleryButton>
                <GalleryButton label="Next image" onClick={() => setZoomed((zoomed + 1) % galleryDishes.length)}>
                  <ChevronRight className="size-5" />
                </GalleryButton>
              </span>
            </figcaption>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setZoomed(null)}
              className="glass absolute -top-4 -right-4 inline-flex size-11 items-center justify-center rounded-full text-foreground hover:text-gold"
            >
              <X className="size-5" />
              <span className="sr-only">Close</span>
            </button>
          </figure>
        </div>
      )}
    </section>
  )
}

function GalleryButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="glass inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:text-gold"
    >
      <span aria-hidden>{children}</span>
      <span className="sr-only">{label}</span>
    </button>
  )
}

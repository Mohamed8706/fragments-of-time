'use client'

import { useEffect, useState } from 'react'

export default function ImageLoadingScreen() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const images = Array.from(document.images)
    const pending = new Set(images.filter(image => !image.complete))
    const listeners: { image: HTMLImageElement; settle: () => void }[] = []
    const previousOverflow = document.body.style.overflow
    let timeout: number | undefined

    const cleanup = () => {
      if (timeout !== undefined) window.clearTimeout(timeout)
      document.body.style.overflow = previousOverflow
      for (const { image, settle } of listeners) {
        image.removeEventListener('load', settle)
        image.removeEventListener('error', settle)
      }
    }

    const dismiss = () => {
      cleanup()
      setLoading(false)
    }

    if (pending.size === 0) {
      setLoading(false)
      return
    }

    document.body.style.overflow = 'hidden'

    const finish = (image: HTMLImageElement) => {
      pending.delete(image)
      if (pending.size === 0) dismiss()
    }

    timeout = window.setTimeout(dismiss, 1000)

    for (const image of pending) {
      const settle = () => finish(image)
      image.addEventListener('load', settle, { once: true })
      image.addEventListener('error', settle, { once: true })
      listeners.push({ image, settle })
      if (image.complete) settle()
    }

    return cleanup
  }, [])

  if (!loading) return null

  return (
    <div
      role="status"
      aria-label="Loading images"
      className="fixed inset-0 z-[100] grid place-items-center bg-ink"
    >
      <svg className="size-10 animate-spin text-accent" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="2" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
      </svg>
      <span className="sr-only">Loading images</span>
    </div>
  )
}

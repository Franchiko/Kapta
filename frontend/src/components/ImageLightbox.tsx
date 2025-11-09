import React, { useEffect, useState, useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useFocusTrap } from '../hooks/useFocusTrap'

type Img = { src: string; alt?: string }

export default function ImageLightbox({ images, startIndex = 0, onClose }: { images: Img[]; startIndex?: number; onClose: () => void }){
  const [index, setIndex] = useState(startIndex)
  const [visible, setVisible] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const [direction, setDirection] = useState<'next' | 'prev' | null>(null)
  const focusTrapRef = useFocusTrap(visible)

  useEffect(() => {
    // animate in
    requestAnimationFrame(() => setVisible(true))
  }, [])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, images])

  function prev() {
    setIndex(i => (i - 1 + images.length) % images.length)
  }
  function next() {
    setIndex(i => (i + 1) % images.length)
  }

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 40) {
      if (dx > 0) prev()
      else next()
    }
    touchStartX.current = null
  }

  if (!images || images.length === 0) return null

  return (
    <div 
      ref={focusTrapRef}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 transition-opacity ${visible ? 'opacity-100' : 'opacity-0'}`} 
      role="dialog" 
      aria-modal="true" 
      onTouchStart={onTouchStart} 
      onTouchEnd={onTouchEnd}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setVisible(false)
          setTimeout(onClose, 200)
        }
      }}
    >
      <button 
        onClick={() => { setVisible(false); setTimeout(onClose, 200) }} 
        aria-label="Cerrar" 
        className="absolute right-4 top-4 text-white p-2 rounded hover:bg-black/40 z-10"
      >
        <X size={24} />
      </button>

      <button 
        onClick={prev} 
        aria-label="Anterior" 
        className="absolute left-4 text-white p-2 rounded hover:bg-black/40 z-10 group"
      >
        <ChevronLeft size={32} />
        <span className="absolute left-full ml-2 py-1 px-2 bg-black/60 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          ← Anterior
        </span>
      </button>

      <div className="relative max-w-[90vw] max-h-[90vh] flex items-center justify-center">
        <div className="overflow-hidden">
          <div 
            className={`flex transition-transform duration-300 ease-in-out transform`}
            style={{
              transform: `translateX(-${index * 100}%)`,
              width: `${images.length * 100}%`
            }}
          >
            {images.map((img, i) => (
              <div key={i} className="flex-shrink-0" style={{ width: `${100 / images.length}%` }}>
                <img 
                  src={img.src} 
                  alt={img.alt || 'Imagen'} 
                  className={`w-auto h-auto max-w-full max-h-[90vh] rounded shadow-lg transform transition-transform duration-300 ${
                    visible ? 'scale-100' : 'scale-95'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <button 
        onClick={next} 
        aria-label="Siguiente" 
        className="absolute right-4 text-white p-2 rounded hover:bg-black/40 z-10 group"
      >
        <ChevronRight size={32} />
        <span className="absolute right-full mr-2 py-1 px-2 bg-black/60 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Siguiente →
        </span>
      </button>

      <div className="absolute bottom-6 text-white text-sm bg-black/60 px-3 py-1 rounded">
        {index + 1} / {images.length}
      </div>
    </div>
  )
}

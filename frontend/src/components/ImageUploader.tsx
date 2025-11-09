import React, { useEffect, useState } from 'react'
import type { StoredImage as SI } from '../utils/storage'
import { listImagesByLote, addImageForLote, deleteImage } from '../utils/storage'

export default function ImageUploader({ loteId }: { loteId?: number }) {
  const [images, setImages] = useState<SI[]>(() => (loteId ? listImagesByLote(loteId) : []))
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (loteId) setImages(listImagesByLote(loteId))
  }, [loteId])

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || files.length === 0) return
    setLoading(true)
    // process files sequentially
    ;(async () => {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        try {
          const data = await resizeFileToDataUrl(file, 1280, 0.8)
          const item = addImageForLote(loteId, { name: file.name, data })
          setImages(prev => [item, ...prev])
        } catch (err) {
          console.error('File processing error', err)
        }
      }
      setLoading(false)
      ;(e.target as HTMLInputElement).value = ''
    })()
  }

  function resizeFileToDataUrl(file: File, maxWidth = 1280, quality = 0.8): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        const img = new Image()
        img.onload = () => {
          const ratio = Math.min(1, maxWidth / img.width)
          const cw = Math.round(img.width * ratio)
          const ch = Math.round(img.height * ratio)
          const canvas = document.createElement('canvas')
          canvas.width = cw
          canvas.height = ch
          const ctx = canvas.getContext('2d')
          if (!ctx) return reject(new Error('Canvas not supported'))
          ctx.drawImage(img, 0, 0, cw, ch)
          try {
            const dataUrl = canvas.toDataURL('image/jpeg', quality)
            resolve(dataUrl)
          } catch (e) {
            reject(e)
          }
        }
        img.onerror = (err) => reject(err)
        img.src = String(reader.result)
      }
      reader.onerror = (err) => reject(err)
      reader.readAsDataURL(file)
    })
  }

  function handleRemove(id: string) {
    const ok = deleteImage(id)
    if (ok) setImages(prev => prev.filter(i => i.id !== id))
  }

  return (
    <div>
  <label className="block mb-2 text-sm font-medium">Subir imagen</label>
  <input aria-label="Subir imagen" type="file" accept="image/*" onChange={handleFile} className="mb-4" />
      {loading && <div className="text-sm text-gray-500 mb-2">Procesando...</div>}
      <div className="grid grid-cols-2 gap-4">
        {images.length === 0 && <div className="text-sm text-gray-500">No hay imágenes cargadas para este lote.</div>}
        {images.map(img => (
          <div key={img.id} className="border rounded overflow-hidden">
            <img src={img.data} alt={img.name} className="w-full h-48 object-cover" />
            <div className="p-2 flex items-center justify-between">
              <div className="text-sm truncate" title={img.name}>{img.name}</div>
              <button onClick={() => handleRemove(img.id)} className="text-red-500 text-sm">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

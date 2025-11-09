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
    const file = e.target.files && e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    setLoading(true)
    reader.onload = () => {
      const data = String(reader.result || '')
      const item = addImageForLote(loteId, { name: file.name, data })
      setImages(prev => [item, ...prev])
      setLoading(false)
      ;(e.target as HTMLInputElement).value = ''
    }
    reader.onerror = () => { console.error('File read error'); setLoading(false) }
    reader.readAsDataURL(file)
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

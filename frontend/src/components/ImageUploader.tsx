import React, { useEffect, useState } from 'react'

type StoredImage = {
  id: string
  name: string
  data: string // base64
}

const STORAGE_KEY = 'kapta_images'

function readFromStorage(): StoredImage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as StoredImage[]
  } catch (e) {
    console.error('Failed to read storage', e)
    return []
  }
}

function saveToStorage(items: StoredImage[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (e) {
    console.error('Failed to write storage', e)
  }
}

export default function ImageUploader() {
  const [images, setImages] = useState<StoredImage[]>(() => readFromStorage())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    saveToStorage(images)
  }, [images])

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files && e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    setLoading(true)
    reader.onload = () => {
      const data = String(reader.result || '')
      const item: StoredImage = { id: cryptoRandomId(), name: file.name, data }
      setImages(prev => [item, ...prev])
      setLoading(false)
      // clear input value to allow same file re-upload
      (e.target as HTMLInputElement).value = ''
    }
    reader.onerror = () => {
      console.error('File read error')
      setLoading(false)
    }
    reader.readAsDataURL(file)
  }

  function removeImage(id: string) {
    setImages(prev => prev.filter(i => i.id !== id))
  }

  return (
    <div>
      <label className="block mb-2 text-sm font-medium">Subir imagen</label>
      <input type="file" accept="image/*" onChange={handleFile} className="mb-4" />
      {loading && <div className="text-sm text-gray-500 mb-2">Procesando...</div>}
      <div className="grid grid-cols-2 gap-4">
        {images.length === 0 && <div className="text-sm text-gray-500">No hay imágenes cargadas.</div>}
        {images.map(img => (
          <div key={img.id} className="border rounded overflow-hidden">
            <img src={img.data} alt={img.name} className="w-full h-48 object-cover" />
            <div className="p-2 flex items-center justify-between">
              <div className="text-sm truncate" title={img.name}>{img.name}</div>
              <button onClick={() => removeImage(img.id)} className="text-red-500 text-sm">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function cryptoRandomId() {
  // simple unique id using crypto if available
  if (typeof crypto !== 'undefined' && (crypto as any).randomUUID) {
    return (crypto as any).randomUUID()
  }
  return Math.random().toString(36).slice(2, 9)
}

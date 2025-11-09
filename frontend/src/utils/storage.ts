export type StoredImage = { id: string; name: string; data: string; loteId?: number }
const KEY = 'kapta_images'

export function readImages(): StoredImage[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) as StoredImage[] : []
  } catch { return [] }
}
export function writeImages(items: StoredImage[]) {
  try { localStorage.setItem(KEY, JSON.stringify(items)) } catch {}
}

export function listImagesByLote(loteId?: number): StoredImage[] {
  if (loteId === undefined) return []
  return readImages().filter(i => i.loteId === loteId)
}

export function addImageForLote(loteId: number | undefined, item: Omit<StoredImage, 'id'>) {
  const items = readImages()
  const id = Math.random().toString(36).slice(2,9)
  const newItem: StoredImage = { id, ...item, loteId }
  items.push(newItem)
  writeImages(items)
  return newItem
}

export function deleteImage(id: string) {
  const items = readImages()
  const filtered = items.filter(i => i.id !== id)
  writeImages(filtered)
  return filtered.length !== items.length
}

export function clearAllImages() { try { localStorage.removeItem(KEY) } catch {} }

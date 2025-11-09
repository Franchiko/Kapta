export type StoredImage = { id: string; name: string; data: string }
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

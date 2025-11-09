import { Lote } from '../types/lote'

const KEY = 'kapta_lotes'

function readRaw(): Lote[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Lote[]) : []
  } catch {
    return []
  }
}

function writeRaw(items: Lote[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {}
}

export function listLotes(): Lote[] {
  return readRaw()
}

export function getLote(id: number): Lote | undefined {
  return readRaw().find((l) => l.id === id)
}

export function createLote(input: Omit<Lote, 'id'>): Lote {
  const items = readRaw()
  const nextId = items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1
  const nuevo: Lote = { id: nextId, ...input }
  items.push(nuevo)
  writeRaw(items)
  return nuevo
}

export function updateLote(id: number, changes: Partial<Omit<Lote, 'id'>>): Lote | undefined {
  const items = readRaw()
  const idx = items.findIndex((i) => i.id === id)
  if (idx === -1) return undefined
  const updated = { ...items[idx], ...changes }
  items[idx] = updated
  writeRaw(items)
  return updated
}

export function deleteLote(id: number): boolean {
  const items = readRaw()
  const filtered = items.filter((i) => i.id !== id)
  if (filtered.length === items.length) return false
  writeRaw(filtered)
  return true
}

export function clearAllLotes() {
  try { localStorage.removeItem(KEY) } catch {}
}

export default { listLotes, getLote, createLote, updateLote, deleteLote, clearAllLotes }

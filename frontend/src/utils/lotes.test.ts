import { beforeEach, describe, expect, it } from 'vitest'
import { clearAllLotes, createLote, listLotes, getLote, updateLote, deleteLote } from './lotes'

beforeEach(() => {
  // reset localStorage key used by los lotes
  clearAllLotes()
})

describe('lotes storage helpers', () => {
  it('creates and lists lotes', () => {
    const l = createLote({
      fecha: '2025-11-09',
      sucursal: 'Central',
      cantidadPapeletas: 2,
      totalPapeletas: 2,
      totalReporte: 200,
      diferencia: 0,
      estado: 'pendiente'
    })
    const all = listLotes()
    expect(all.length).toBe(1)
    expect(all[0].id).toBe(l.id)
  })

  it('gets lote by id', () => {
    const a = createLote({
      fecha: '2025-11-09',
      sucursal: 'A',
      cantidadPapeletas: 1,
      totalPapeletas: 1,
      totalReporte: 100,
      diferencia: 0,
      estado: 'validado'
    })
    const found = getLote(a.id)
    expect(found).toBeDefined()
    expect(found?.sucursal).toBe('A')
  })

  it('updates a lote', () => {
    const a = createLote({
      fecha: '2025-11-09',
      sucursal: 'X',
      cantidadPapeletas: 3,
      totalPapeletas: 3,
      totalReporte: 300,
      diferencia: 0,
      estado: 'pendiente'
    })
    const updated = updateLote(a.id, { estado: 'validado', diferencia: 0 })
    expect(updated).toBeDefined()
    expect(updated?.estado).toBe('validado')
  })

  it('deletes a lote', () => {
    const a = createLote({
      fecha: '2025-11-09',
      sucursal: 'Del',
      cantidadPapeletas: 1,
      totalPapeletas: 1,
      totalReporte: 50,
      diferencia: 0,
      estado: 'pendiente'
    })
    const ok = deleteLote(a.id)
    expect(ok).toBe(true)
    expect(listLotes().length).toBe(0)
  })
})

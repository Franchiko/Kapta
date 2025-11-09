import { describe, it, expect } from 'vitest'
import { convertToCSV, parseCSVtoLotes } from '../export'
import type { Lote } from '../../types/lote'

describe('Export/Import Utils', () => {
  const testLotes: Lote[] = [
    {
      id: 1,
      fecha: '2025-11-09',
      sucursal: 'CV9037',
      cantidadPapeletas: 2,
      totalPapeletas: 1500.50,
      totalReporte: 1500.50,
      diferencia: 0,
      estado: 'pendiente',
      observaciones: 'Test lote'
    },
    {
      id: 2,
      fecha: '2025-11-09',
      sucursal: 'CV9037',
      cantidadPapeletas: 1,
      totalPapeletas: 2500,
      totalReporte: 2500,
      diferencia: 0,
      estado: 'completado',
      observaciones: 'Lote con coma, y "comillas"'
    }
  ]

  describe('convertToCSV', () => {
    it('should convert lotes to CSV format', () => {
      const csv = convertToCSV(testLotes)
      const lines = csv.split('\n')
      
      expect(lines[0]).to.include('ID,Fecha,Sucursal')
      expect(lines[1]).to.include('1,2025-11-09,CV9037')
      expect(lines[2]).to.include('2,2025-11-09,CV9037')
    })

    it('should properly escape commas and quotes', () => {
      const csv = convertToCSV(testLotes)
      const lines = csv.split('\n')
      
      expect(lines[2]).to.include('"Lote con coma, y ""comillas"""')
    })
  })

  describe('parseCSVtoLotes', () => {
    it('should parse CSV content back to lotes', () => {
      const csv = convertToCSV(testLotes)
      const parsed = parseCSVtoLotes(csv)
      
      expect(parsed).to.have.length(2)
      expect(parsed[0]).to.include({
        fecha: '2025-11-09',
        sucursal: 'CV9037',
        cantidadPapeletas: 2,
        totalPapeletas: 1500.50,
        totalReporte: 1500.50,
        diferencia: 0,
        estado: 'pendiente',
        observaciones: 'Test lote'
      })
    })

    it('should handle empty values', () => {
      const csv = 'ID,Fecha,Sucursal,Cantidad Papeletas,Total Papeletas,Total Reporte,Diferencia,Estado,Observaciones\n1,2025-11-09,CV9037,1,1000,1000,0,pendiente,'
      const parsed = parseCSVtoLotes(csv)
      
      expect(parsed[0].observaciones).to.equal('')
    })

    it('should handle malformed CSV gracefully', () => {
      const csv = 'malformed,csv,content'
      expect(() => parseCSVtoLotes(csv)).not.to.throw()
    })
  })
})
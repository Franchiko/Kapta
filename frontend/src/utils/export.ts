import type { Lote } from '../types/lote'

function convertToCSV(lotes: Lote[]): string {
  // Definir las columnas que queremos exportar
  const headers = [
    'ID',
    'Fecha',
    'Sucursal',
    'Cantidad Papeletas',
    'Total Papeletas',
    'Total Reporte',
    'Diferencia',
    'Estado',
    'Observaciones'
  ]

  // Convertir cada lote a una fila de CSV
  const rows = lotes.map(lote => [
    lote.id,
    lote.fecha,
    lote.sucursal,
    lote.cantidadPapeletas,
    lote.totalPapeletas,
    lote.totalReporte,
    lote.diferencia,
    lote.estado,
    lote.observaciones || ''
  ])

  // Unir headers y filas
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => 
      // Escapar comas y comillas en el contenido
      typeof cell === 'string' && (cell.includes(',') || cell.includes('"')) 
        ? `"${cell.replace(/"/g, '""')}"` 
        : cell
    ).join(','))
  ].join('\n')

  return csvContent
}

export function exportLotesToCSV(lotes: Lote[], filename = 'lotes.csv'): void {
  const csvContent = convertToCSV(lotes)
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  
  // Crear URL para descargar
  const link = document.createElement('a')
  if (navigator.msSaveBlob) { // IE 10+
    navigator.msSaveBlob(blob, filename)
  } else {
    link.href = URL.createObjectURL(blob)
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

export function parseCSVtoLotes(csvContent: string): Omit<Lote, 'id'>[] {
  const lines = csvContent.split('\n')
  const headers = lines[0].split(',')
  
  return lines.slice(1) // Skip headers
    .filter(line => line.trim()) // Skip empty lines
    .map(line => {
      const values = line.split(',')
      const lote: Record<string, any> = {}
      
      headers.forEach((header, index) => {
        const value = values[index]?.trim()
        switch(header.trim()) {
          case 'Fecha':
            lote.fecha = value
            break
          case 'Sucursal':
            lote.sucursal = value
            break
          case 'Cantidad Papeletas':
            lote.cantidadPapeletas = parseInt(value, 10)
            break
          case 'Total Papeletas':
            lote.totalPapeletas = parseFloat(value)
            break
          case 'Total Reporte':
            lote.totalReporte = parseFloat(value)
            break
          case 'Diferencia':
            lote.diferencia = parseFloat(value)
            break
          case 'Estado':
            lote.estado = value
            break
          case 'Observaciones':
            lote.observaciones = value || ''
            break
        }
      })
      
      return lote as Omit<Lote, 'id'>
    })
}
import React, { useEffect, useState, useRef } from 'react'
import TarjetaLote from './TarjetaLote'
import type { Lote } from '../types/lote'
import { listLotes, createLote } from '../utils/lotes'
import { exportLotesToCSV, parseCSVtoLotes } from '../utils/export'
import { Download, Upload, FileText } from 'lucide-react'

export default function VistaLista({ onVerDetalle }: { onVerDetalle: (id?: number) => void }){
  const [lotes, setLotes] = useState<Lote[]>([])

  useEffect(() => {
    setLotes(listLotes())
  }, [])

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Historial de Lotes</h2>
          <p className="text-gray-600">Todos los lotes de depósito registrados</p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => exportLotesToCSV(lotes, `lotes-${new Date().toISOString().slice(0,10)}.csv`)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2"
            aria-label="Exportar a CSV"
          >
            <Download size={20} />
            <span>Exportar CSV</span>
          </button>
          
          <label className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2 cursor-pointer">
            <Upload size={20} />
            <span>Importar CSV</span>
            <input
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) return
                
                const reader = new FileReader()
                reader.onload = (event) => {
                  try {
                    const csvContent = event.target?.result as string
                    const lotesNuevos = parseCSVtoLotes(csvContent)
                    
                    // Crear nuevos lotes
                    lotesNuevos.forEach(lote => {
                      createLote(lote)
                    })
                    
                    // Actualizar la lista
                    setLotes(listLotes())
                    alert('Importación completada con éxito')
                  } catch (error) {
                    console.error('Error al importar:', error)
                    alert('Error al importar el archivo CSV. Verifica el formato.')
                  }
                }
                reader.readAsText(file)
              }}
            />
          </label>
        </div>
      </div>

      {lotes.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-700">No hay lotes registrados aún. Crea uno nuevo para comenzar.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lotes.map(lote => (
            <TarjetaLote key={lote.id} lote={lote} onVerDetalle={() => onVerDetalle(lote.id)} />
          ))}
        </div>
      )}
    </div>
  )
}

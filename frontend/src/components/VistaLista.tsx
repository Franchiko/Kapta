import React from 'react'
import TarjetaLote from './TarjetaLote'
import type { Lote } from '../types/lote'

export default function VistaLista({ onVerDetalle }: { onVerDetalle: () => void }){
  const lotesEjemplo: Lote[] = [
    { id: 1, fecha: '2025-11-06', sucursal: 'Sucursal Centro', cantidadPapeletas: 3, totalPapeletas: 450.0, totalReporte: 450.0, diferencia: 0, estado: 'validado' },
    { id: 2, fecha: '2025-11-04', sucursal: 'Sucursal Mall Plaza', cantidadPapeletas: 2, totalPapeletas: 320.5, totalReporte: 325.0, diferencia: -4.5, estado: 'pendiente' }
  ]

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Historial de Lotes</h2>
        <p className="text-gray-600">Todos los lotes de depósito registrados</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {lotesEjemplo.map(lote => (
          <TarjetaLote key={lote.id} lote={lote} onVerDetalle={onVerDetalle} />
        ))}
      </div>
    </div>
  )
}

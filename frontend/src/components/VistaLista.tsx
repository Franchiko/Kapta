import React, { useEffect, useState } from 'react'
import TarjetaLote from './TarjetaLote'
import type { Lote } from '../types/lote'
import { listLotes } from '../utils/lotes'

export default function VistaLista({ onVerDetalle }: { onVerDetalle: (id?: number) => void }){
  const [lotes, setLotes] = useState<Lote[]>([])

  useEffect(() => {
    setLotes(listLotes())
  }, [])

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Historial de Lotes</h2>
        <p className="text-gray-600">Todos los lotes de depósito registrados</p>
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

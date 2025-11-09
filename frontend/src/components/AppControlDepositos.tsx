import React, { useState } from 'react'
import VistaLista from './VistaLista'
import VistaNuevoLote from './VistaNuevoLote'
import VistaDetalle from './VistaDetalle'
import { Plus } from 'lucide-react'

export default function AppControlDepositos(){
  const [vistaActual, setVistaActual] = useState<'lista'|'nuevo'|'detalle'>('lista')
  const [selectedId, setSelectedId] = useState<number | undefined>(undefined)
  const [refreshKey, setRefreshKey] = useState(0)

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="text-white shadow-lg acd-header">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Control de Depósitos</h1>
              <p className="text-sm opacity-90">Sistema de gestión de lotes bancarios</p>
            </div>

            {vistaActual === 'lista' && (
              <button onClick={() => setVistaActual('nuevo')} className="bg-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center gap-2 acd-primary" aria-label="Crear nuevo lote">
                <Plus size={20} /> Nuevo Lote
              </button>
            )}

            {vistaActual !== 'lista' && (
              <button onClick={() => setVistaActual('lista')} className="bg-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition acd-primary" aria-label="Volver a la lista">
                ← Volver a Lista
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {vistaActual === 'lista' && <VistaLista onVerDetalle={(id?: number) => { setSelectedId(id); setVistaActual('detalle') }} key={refreshKey} />}
        {vistaActual === 'nuevo' && <VistaNuevoLote onGuardar={(id?: number) => { setSelectedId(id); setVistaActual('lista'); setRefreshKey(k => k + 1) }} />}
        {vistaActual === 'detalle' && <VistaDetalle id={selectedId} />}
      </main>
    </div>
  )
}


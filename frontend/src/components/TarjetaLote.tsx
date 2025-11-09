import React from 'react'
import { Eye, AlertCircle, CheckCircle } from 'lucide-react'
import type { Lote } from '../types/lote'

export default function TarjetaLote({ lote, onVerDetalle }: { lote: Lote; onVerDetalle: () => void }){
  const tieneDiferencia = Math.abs(lote.diferencia) > 0.01

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-5 border border-gray-200">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-sm text-gray-500">Fecha de depósito</p>
          <p className="text-lg font-bold text-gray-800">{lote.fecha}</p>
          <p className="text-xs font-semibold mt-1 acd-primary">📍 {lote.sucursal}</p>
        </div>

        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${lote.estado === 'validado' ? 'bg-green-100 text-green-700' : lote.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
          {lote.estado === 'validado' ? '✓ Validado' : '⏳ Pendiente'}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Papeletas:</span>
          <span className="font-semibold">{lote.cantidadPapeletas} papeletas</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Total papeletas:</span>
          <span className="font-semibold acd-primary">${lote.totalPapeletas.toLocaleString('es-CL')}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Total reporte:</span>
          <span className="font-semibold acd-primary">${lote.totalReporte.toLocaleString('es-CL')}</span>
        </div>

        <div className="flex justify-between text-sm pt-2 border-t">
          <span className="text-gray-600">Diferencia:</span>
          <span className={`font-bold ${tieneDiferencia ? 'text-red-600' : 'text-green-600'}`}>
            {tieneDiferencia ? (
              <span className="flex items-center gap-1"><AlertCircle size={16} />${Math.abs(lote.diferencia).toLocaleString('es-CL')}</span>
            ) : (
              <span className="flex items-center gap-1"><CheckCircle size={16} />$0</span>
            )}
          </span>
        </div>
      </div>

      <button onClick={onVerDetalle} className="w-full text-white py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2 acd-primary-bg" aria-label={`Ver detalle del lote ${lote.id}`}>
        <Eye size={18} /> Ver Detalle
      </button>
    </div>
  )
}

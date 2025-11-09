import React, { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import type { Lote } from '../types/lote'
import { getLote } from '../utils/lotes'
import { listImagesByLote } from '../utils/storage'
import ImageUploader from './ImageUploader'
import ImageLightbox from './ImageLightbox'

export default function VistaDetalle({ id }: { id?: number | undefined }){
  const lote = id ? getLote(id) : undefined

  if (!lote) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-700">No se encontró el lote seleccionado.</p>
        </div>
      </div>
    )
  }

  const loteEjemplo: Lote & { banco: string; observaciones?: string; papeletas: any[] } = {
    // merge stored lote and some placeholders for UI fields
    ...lote,
    fecha: lote.fecha || new Date().toISOString().slice(0,10),
    banco: 'Banco de Chile',
    observaciones: '',
    papeletas: []
  }

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const imagens = listImagesByLote(loteEjemplo.id)

  function openLightbox(idx: number) {
    setLightboxIndex(idx)
  }

  function closeLightbox() {
    setLightboxIndex(null)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Lote #{loteEjemplo.id}</h2>
            <p className="text-gray-600">Depositado el {loteEjemplo.fecha}</p>
            <p className="text-sm font-semibold mt-2 acd-primary">📍 {loteEjemplo.sucursal}</p>
          </div>
          <span className="px-4 py-2 rounded-full text-sm font-semibold bg-green-100 text-green-700">✓ Validado</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="space-y-6">
          {/* Thumbnails for images attached to this lote */}
          <div className="bg-white rounded-lg shadow-lg p-4">
            <h3 className="text-lg font-bold text-gray-800 mb-3">📷 Imágenes del Lote</h3>
              <div className="grid grid-cols-3 gap-3">
                {imagens.length === 0 && <div className="text-sm text-gray-500">No hay imágenes para este lote.</div>}
                {imagens.map((img, idx) => (
                  <div key={img.id} className="border rounded overflow-hidden">
                    <button onClick={() => openLightbox(idx)} className="w-full h-24 block p-0">
                      <img src={img.data} alt={img.name} className="w-full h-24 object-cover" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          {/* Image uploader to add images directly from detalle */}
          <div className="bg-white rounded-lg shadow-lg p-4">
            <h3 className="text-lg font-bold text-gray-800 mb-3">📤 Agregar imágenes</h3>
            {/* ImageUploader component accepts loteId prop */}
            <ImageUploader loteId={loteEjemplo.id} />
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">📄 Papeletas ({loteEjemplo.papeletas.length})</h3>
            <div className="grid grid-cols-2 gap-3">
              {loteEjemplo.papeletas.map((p, index) => (
                <div key={index} className="border-2 border-gray-200 rounded-lg p-2 transition cursor-pointer hover:border-opacity-100" onMouseEnter={(e) => e.currentTarget.style.borderColor = '#0E4CB0'} onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgb(229, 231, 235)'}>
                  <div className="bg-gray-100 rounded h-32 flex items-center justify-center mb-2"><span className="text-gray-400 text-sm">Papeleta #{index + 1}</span></div>
                  <p className="text-xs text-gray-600 text-center">N° {p.numero}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Reporte de Ventas</h3>
            <div className="border-2 border-gray-200 rounded-lg p-4 transition cursor-pointer hover:border-opacity-100" onMouseEnter={(e) => e.currentTarget.style.borderColor = '#0E4CB0'} onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgb(229, 231, 235)'}>
              <div className="bg-gray-100 rounded h-48 flex items-center justify-center"><span className="text-gray-400">Foto del reporte</span></div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Detalle de Papeletas</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-gray-700">#</th>
                    <th className="px-3 py-2 text-left font-semibold text-gray-700">N° Papeleta</th>
                    <th className="px-3 py-2 text-left font-semibold text-gray-700">Fecha</th>
                    <th className="px-3 py-2 text-right font-semibold text-gray-700">Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {loteEjemplo.papeletas.map((p, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-3 py-2">{index + 1}</td>
                      <td className="px-3 py-2 font-mono">{p.numero}</td>
                      <td className="px-3 py-2">{p.fecha}</td>
                      <td className="px-3 py-2 text-right font-semibold">${p.monto.toLocaleString('es-CL')}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 font-bold acd-table-total">
                    <td colSpan={3} className="px-3 py-3 text-gray-700">TOTAL</td>
                    <td className="px-3 py-3 text-right text-lg acd-total-value">${loteEjemplo.totalPapeletas.toLocaleString('es-CL')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Comparación</h3>
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-gray-700 font-semibold">Total papeletas:</span><span className="text-lg font-bold">${loteEjemplo.totalPapeletas.toLocaleString('es-CL')}</span></div>
              <div className="flex justify-between"><span className="text-gray-700 font-semibold">Total reporte:</span><span className="text-lg font-bold">${loteEjemplo.totalReporte.toLocaleString('es-CL')}</span></div>
              <div className="flex justify-between pt-3 border-t-2 border-green-200"><span className="text-gray-700 font-semibold">Diferencia:</span><span className="text-xl font-bold text-green-600 flex items-center gap-2"><CheckCircle size={20} />$0 ✓</span></div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Información Adicional</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Sucursal:</span><span className="font-semibold">{loteEjemplo.sucursal}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Banco:</span><span className="font-semibold">{loteEjemplo.banco}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Estado:</span><span className="font-semibold text-green-600">Validado</span></div>
              {loteEjemplo.observaciones && (<div className="pt-3 border-t"><p className="text-gray-600 mb-1">Observaciones:</p><p className="text-gray-800">{loteEjemplo.observaciones}</p></div>)}
            </div>
          </div>
        </div>
      </div>
      {lightboxIndex !== null && <ImageLightbox images={imagens.map(i => ({ src: i.data, alt: i.name }))} startIndex={lightboxIndex} onClose={closeLightbox} />}
    </div>
  )
}

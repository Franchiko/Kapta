import React from 'react'
import { Upload, X } from 'lucide-react'

export default function TarjetaPapeleta({ numero }: { numero: number }){
  return (
    <div className="border-2 border-gray-200 rounded-lg p-4 mb-4 hover:border-blue-300 transition">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-bold text-gray-700">Papeleta #{numero}</h4>
        <button className="text-red-500 hover:text-red-700 transition" aria-label={`Eliminar papeleta ${numero}`} title="Eliminar papeleta"><X size={20} /></button>
      </div>

      <div className="border border-dashed border-gray-300 rounded p-4 mb-3 text-center transition cursor-pointer hover:border-opacity-100 acd-primary-border">
        <Upload size={32} className="mx-auto text-gray-400 mb-2" />
        <p className="text-sm text-gray-600">Subir foto de papeleta</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">N° Papeleta</label>
          <input type="text" placeholder="12345" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:border-transparent text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Fecha prep.</label>
          <input type="date" aria-label="Fecha de preparación" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:border-transparent text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Monto</label>
          <input type="number" aria-label="Monto papeleta" placeholder="0.00" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:border-transparent text-sm" />
        </div>
      </div>
    </div>
  )
}

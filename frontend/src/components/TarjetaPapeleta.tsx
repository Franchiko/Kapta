import React, { useState, useRef } from 'react'
import { Upload, X, Image as ImageIcon, XCircle } from 'lucide-react'
import type { Papeleta } from '../types/papeleta'
import ImageLightbox from './ImageLightbox'

type Props = {
  numero: number
  onChange?: (papeleta: Partial<Papeleta>) => void
  onDelete?: () => void
  initialData?: Partial<Papeleta>
}

export default function TarjetaPapeleta({ numero, onChange, onDelete, initialData }: Props): JSX.Element {
  const [numeroPapeleta, setNumeroPapeleta] = useState(initialData?.numero || '')
  const [fechaPrep, setFechaPrep] = useState(initialData?.fechaPrep || '')
  const [monto, setMonto] = useState(initialData?.monto?.toString() || '')
  const [fotos, setFotos] = useState<string[]>(initialData?.fotos || [])
  const [showLightbox, setShowLightbox] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Notificar cambios al padre
  const notifyChanges = () => {
    if (onChange) {
      onChange({
        numero: numeroPapeleta,
        fechaPrep,
        monto: monto ? parseInt(monto) : 0,
        fotos
      })
    }
  }

  // Manejar subida de imágenes
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const newFotos: string[] = []
    
    for (const file of files) {
      // Convertir a base64
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result as string)
        reader.readAsDataURL(file)
      })
      
      newFotos.push(base64)
    }
    
    const updatedFotos = [...fotos, ...newFotos]
    setFotos(updatedFotos)
    onChange?.({ fotos: updatedFotos })
  }
  return (
    <div className="border-2 border-gray-200 rounded-lg p-4 mb-4 hover:border-blue-300 transition">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-bold text-gray-700">Papeleta #{numero}</h4>
        <button 
          onClick={onDelete}
          className="text-red-500 hover:text-red-700 transition" 
          aria-label={`Eliminar papeleta ${numero}`} 
          title="Eliminar papeleta"
        >
          <X size={20} />
        </button>
      </div>

      {/* Zona de fotos */}
      {fotos.length > 0 ? (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {fotos.map((foto, index) => (
              <div key={index} className="relative group">
                <img 
                  src={foto} 
                  alt={`Foto ${index + 1} de papeleta ${numero}`}
                  className="w-24 h-24 object-cover rounded cursor-pointer"
                  onClick={() => setShowLightbox(true)}
                />
                <button
                  onClick={() => {
                    const newFotos = fotos.filter((_, i) => i !== index)
                    setFotos(newFotos)
                    onChange?.({ fotos: newFotos })
                  }}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                  aria-label="Eliminar foto"
                >
                  <XCircle size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <label className="border border-dashed border-gray-300 rounded p-4 mb-3 text-center transition cursor-pointer hover:border-opacity-100 acd-primary-border block">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileUpload}
          />
          <Upload size={32} className="mx-auto text-gray-400 mb-2" />
          <p className="text-sm text-gray-600">Subir foto de papeleta</p>
        </label>
      )}

      {/* Campos de datos */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">N° Papeleta</label>
          <input 
            type="text" 
            value={numeroPapeleta}
            onChange={(e) => {
              setNumeroPapeleta(e.target.value)
              notifyChanges()
            }}
            placeholder="12345" 
            className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:border-transparent text-sm" 
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Fecha prep.</label>
          <input 
            type="date" 
            value={fechaPrep}
            onChange={(e) => {
              setFechaPrep(e.target.value)
              notifyChanges()
            }}
            aria-label="Fecha de preparación" 
            className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:border-transparent text-sm" 
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Monto</label>
          <input 
            type="text" 
            value={monto}
            onChange={(e) => {
              // Eliminar cualquier caracter que no sea número o punto
              const newValue = e.target.value.replace(/[^\d.]/g, '')
              // Eliminar puntos y convertir a número
              const numericValue = parseInt(newValue.replace(/\./g, '')) || 0
              // Formatear con puntos de miles
              const formatted = numericValue.toLocaleString('es-CL').replace(/,/g, '.')
              setMonto(formatted)
              onChange?.({
                numero: numeroPapeleta,
                fechaPrep,
                monto: numericValue,
                fotos
              })
            }}
            onBlur={() => {
              // Asegurar que siempre tenga el formato correcto al perder el foco
              if (monto) {
                const numericValue = parseInt(monto.replace(/\./g, '')) || 0
                const formatted = numericValue.toLocaleString('es-CL').replace(/,/g, '.')
                setMonto(formatted)
              }
            }}
            aria-label="Monto papeleta" 
            placeholder="0" 
            className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:border-transparent text-sm" 
          />
        </div>
      </div>

      {/* Lightbox de imágenes */}
      {showLightbox && fotos.length > 0 && (
        <ImageLightbox
          images={fotos.map(src => ({ src }))}
          onClose={() => setShowLightbox(false)}
        />
      )}
    </div>
  )
}

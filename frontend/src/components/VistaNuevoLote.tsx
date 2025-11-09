import React, { useState, useEffect } from 'react'
import TarjetaPapeleta from './TarjetaPapeleta'
import { Plus } from 'lucide-react'
import { createLote } from '../utils/lotes'
import type { Papeleta } from '../types/papeleta'

export default function VistaNuevoLote({ onGuardar }: { onGuardar: (id?: number) => void }){
  const [sucursal, setSucursal] = useState('')
  const [totalReporte, setTotalReporte] = useState<number | ''>('')
  const [papeletas, setPapeletas] = useState<Partial<Papeleta>[]>([{ numero: '1' }])
  
  // Calcular total de papeletas
  useEffect(() => {
    const total = papeletas.reduce((sum, p) => sum + (p.monto || 0), 0)
    setTotalReporte(total || '')
  }, [papeletas])

  function handleGuardar() {
    const totalPapeletas = papeletas.reduce((sum, p) => sum + (p.monto || 0), 0)
    
    const nuevo = createLote({
      fecha: new Date().toISOString().slice(0,10),
      sucursal: sucursal || 'CV9037',
      cantidadPapeletas: papeletas.length,
      totalPapeletas: totalPapeletas,
      totalReporte: Number(totalReporte) || 0,
      diferencia: totalPapeletas - (Number(totalReporte) || 0),
      estado: 'pendiente'
    })
    onGuardar(nuevo.id)
  }

  function handlePapeletaChange(index: number, data: Partial<Papeleta>) {
    const newPapeletas = [...papeletas]
    newPapeletas[index] = { ...newPapeletas[index], ...data }
    setPapeletas(newPapeletas)
    
    // Actualizar el total del reporte automáticamente
    const nuevoTotal = newPapeletas.reduce((sum, p) => sum + (parseFloat(p.monto?.toString() || '0') || 0), 0)
    setTotalReporte(nuevoTotal || '')
  }

  function handleAgregarPapeleta() {
    setPapeletas([...papeletas, { 
      numero: (papeletas.length + 1).toString() 
    }])
  }

  function handleEliminarPapeleta(index: number) {
    const newPapeletas = papeletas.filter((_, i) => i !== index)
    setPapeletas(newPapeletas)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Nuevo Lote de Depósito</h2>
        <p className="text-gray-600">Registra las papeletas preparadas y el reporte de ventas</p>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <label className="block text-sm font-bold text-gray-700 mb-2">📍 Sucursal *</label>
          <select value={sucursal} onChange={(e) => setSucursal(e.target.value)} aria-label="Seleccionar sucursal" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg font-semibold focus:ring-2 focus:border-transparent">
            <option value="">Seleccionar sucursal...</option>
            <option value="CV9037">CV9037</option>
            <option value="CV9059">CV9059</option>
            <option value="CV0509">CV0509</option>
            <option value="CV0548">CV0548</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">* Campo obligatorio - Selecciona la sucursal que realiza el depósito</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">📄 Papeletas de Depósito Preparadas</h3>
        
        {papeletas.map((papeleta, index) => (
          <TarjetaPapeleta
            key={index}
            numero={index + 1}
            initialData={papeleta}
            onChange={(data) => handlePapeletaChange(index, data)}
            onDelete={() => handleEliminarPapeleta(index)}
          />
        ))}

        <button 
          onClick={handleAgregarPapeleta}
          className="w-full mt-4 border-2 acd-dashed py-3 rounded-lg font-semibold hover:opacity-80 transition flex items-center justify-center gap-2 acd-primary acd-hover-bg acd-soft-bg" 
          aria-label="Agregar otra papeleta"
        >
          <Plus size={20} /> Agregar Otra Papeleta
        </button>

        <div className="mt-6 pt-4 border-t-2 border-gray-200">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-700">SUBTOTAL PAPELETAS:</span>
            <span className="text-2xl font-bold acd-primary">
              ${papeletas.reduce((sum, p) => sum + (parseInt(p.monto?.toString() || '0') || 0), 0).toLocaleString('es-CL')}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">📊 Reporte de Ventas (Sistema de Gestión)</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-opacity-50 transition cursor-pointer acd-hover-bg" role="button" tabIndex={0} aria-label="Subir foto del reporte">
          <Plus size={48} className="mx-auto text-gray-400 mb-3" />
          <p className="text-gray-600 font-semibold">Haz clic para subir foto del reporte</p>
          <p className="text-sm text-gray-400 mt-1">JPG, PNG o PDF - Máximo 10MB</p>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Monto según reporte de ventas</label>
          <input value={totalReporte} onChange={(e) => setTotalReporte(e.target.value === '' ? '' : Number(e.target.value))} type="number" placeholder="0.00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent" />
        </div>

        <div className="mt-6 flex justify-end">
          <button 
            onClick={handleGuardar}
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition flex items-center gap-2"
          >
            Guardar Lote
          </button>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Banco donde se depositó</label>
          <select aria-label="Seleccionar banco" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent">
            <option>Seleccionar banco...</option>
            <option>Banco de Chile</option>
          </select>
        </div>
      </div>

      <div className="rounded-lg shadow-lg p-6 mb-6 acd-gradient-summary">
        <h3 className="text-xl font-bold text-gray-800 mb-4">📋 Resumen y Comparación</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-semibold">Total papeletas:</span>
            <span className="text-xl font-bold text-gray-800">$0.00</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-semibold">Total reporte ventas:</span>
            <span className="text-xl font-bold text-gray-800">$0.00</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t-2 acd-primary-border">
            <span className="text-gray-700 font-semibold">Diferencia:</span>
            <span className="text-2xl font-bold text-green-600">$0.00 ✓</span>
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Observaciones (opcional)</label>
          <textarea rows={3} placeholder="Agregar comentarios o notas sobre este lote..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent" />
        </div>
      </div>

        <div className="flex gap-4">
        <button onClick={() => onGuardar()} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">Cancelar</button>
        <button onClick={handleGuardar} className="flex-1 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition acd-primary-bg" aria-label="Guardar lote">💾 Guardar Lote</button>
      </div>
    </div>
  )
}

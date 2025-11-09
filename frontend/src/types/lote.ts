export type Lote = {
  id: number
  fecha: string
  sucursal: string
  cantidadPapeletas: number
  totalPapeletas: number
  totalReporte: number
  diferencia: number
  estado: 'validado' | 'pendiente' | 'error'
}

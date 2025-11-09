export type Papeleta = {
  id: string
  numero: string
  fechaPrep: string
  monto: number
  fotos: string[] // URLs o base64 de las imágenes
  loteId?: number
}
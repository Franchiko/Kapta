import { CompressImageMessage, CompressImageResponse, compressImage } from './imageCompression'

self.onmessage = async (e: MessageEvent<CompressImageMessage>) => {
  if (e.data.type === 'compress') {
    try {
      const { imageData, maxWidth, maxHeight, quality } = e.data
      const result = await compressImage(imageData, maxWidth, maxHeight, quality)
      
      const response: CompressImageResponse = {
        type: 'compressed',
        ...result
      }
      self.postMessage(response)
    } catch (error) {
      self.postMessage({ type: 'error', error: (error as Error).message })
    }
  }
}
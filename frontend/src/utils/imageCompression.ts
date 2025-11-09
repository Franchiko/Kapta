// Types for the worker messages
export type CompressImageMessage = {
  type: 'compress'
  imageData: string
  maxWidth: number
  maxHeight: number
  quality: number
}

export type CompressImageResponse = {
  type: 'compressed'
  compressedImage: string
  originalSize: number
  compressedSize: number
}

// Helper function to compress image using canvas
export function compressImage(
  imageData: string,
  maxWidth: number,
  maxHeight: number,
  quality: number
): Promise<{ compressedImage: string; originalSize: number; compressedSize: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.src = imageData

    img.onload = () => {
      let width = img.width
      let height = img.height

      // Calculate new dimensions
      if (width > maxWidth) {
        height = (height * maxWidth) / width
        width = maxWidth
      }
      if (height > maxHeight) {
        width = (width * maxHeight) / height
        height = maxHeight
      }

      // Create canvas
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height

      // Draw and compress
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        reject(new Error('Could not get canvas context'))
        return
      }

      ctx.drawImage(img, 0, 0, width, height)
      const compressedImage = canvas.toDataURL('image/jpeg', quality)

      resolve({
        compressedImage,
        originalSize: imageData.length,
        compressedSize: compressedImage.length
      })
    }

    img.onerror = () => reject(new Error('Failed to load image'))
  })
}
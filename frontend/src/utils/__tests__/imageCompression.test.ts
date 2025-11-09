import { describe, it, expect } from 'vitest'
import { compressImage } from '../imageCompression'

describe('Image Compression', () => {
  const createMockImageData = (width: number, height: number): string => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.fillStyle = 'red'
      ctx.fillRect(0, 0, width, height)
    }
    return canvas.toDataURL()
  }

  it('should compress image to specified dimensions', async () => {
    const originalImageData = createMockImageData(2000, 1500)
    const maxWidth = 800
    const maxHeight = 600
    const quality = 0.8

    const result = await compressImage(originalImageData, maxWidth, maxHeight, quality)

    // Create temp image to check dimensions
    const img = new Image()
    await new Promise<void>((resolve, reject) => {
      img.onload = () => {
        expect(img.width).toBeLessThanOrEqual(maxWidth)
        expect(img.height).toBeLessThanOrEqual(maxHeight)
        expect(result.compressedSize).toBeLessThan(result.originalSize)
        resolve()
      }
      img.onerror = reject
      img.src = result.compressedImage
    })
  })

  it('should maintain aspect ratio', async () => {
    const originalWidth = 1600
    const originalHeight = 900
    const originalImageData = createMockImageData(originalWidth, originalHeight)
    const maxWidth = 800
    const maxHeight = 600
    const quality = 0.8

    const result = await compressImage(originalImageData, maxWidth, maxHeight, quality)

    const img = new Image()
    await new Promise<void>((resolve, reject) => {
      img.onload = () => {
        const aspectRatio = originalWidth / originalHeight
        const newAspectRatio = img.width / img.height
        expect(Math.abs(aspectRatio - newAspectRatio)).toBeLessThan(0.01)
        resolve()
      }
      img.onerror = reject
      img.src = result.compressedImage
    })
  })

  it('should handle errors gracefully', async () => {
    const invalidImageData = 'invalid-data'
    await expect(compressImage(invalidImageData, 800, 600, 0.8))
      .rejects.toThrow('Failed to load image')
  })
})
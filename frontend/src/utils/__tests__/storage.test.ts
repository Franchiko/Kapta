import { describe, it, expect, beforeEach, vi } from 'vitest'
import { readImages, writeImages, listImagesByLote, addImageForLote, deleteImage, clearAllImages } from '../utils/storage'
import type { StoredImage } from '../utils/storage'

describe('Storage Utils', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
    vi.spyOn(Storage.prototype, 'setItem')
    vi.spyOn(Storage.prototype, 'getItem')
  })

  describe('readImages', () => {
    it('should return empty array when no images stored', () => {
      expect(readImages()).toEqual([])
    })

    it('should return parsed array of images when available', () => {
      const testImages: StoredImage[] = [
        { id: '1', name: 'test.jpg', data: 'base64', loteId: 1 }
      ]
      localStorage.setItem('kapta_images', JSON.stringify(testImages))
      expect(readImages()).toEqual(testImages)
    })

    it('should handle invalid JSON gracefully', () => {
      localStorage.setItem('kapta_images', 'invalid json')
      expect(readImages()).toEqual([])
    })
  })

  describe('writeImages', () => {
    it('should store images in localStorage', () => {
      const testImages: StoredImage[] = [
        { id: '1', name: 'test.jpg', data: 'base64', loteId: 1 }
      ]
      writeImages(testImages)
      expect(localStorage.setItem).toHaveBeenCalledWith('kapta_images', JSON.stringify(testImages))
    })

    it('should handle errors gracefully', () => {
      const mockError = new Error('Storage quota exceeded')
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw mockError })
      
      expect(() => writeImages([{ id: '1', name: 'test.jpg', data: 'base64' }]))
        .not.toThrow()
    })
  })

  describe('listImagesByLote', () => {
    it('should return empty array for undefined loteId', () => {
      expect(listImagesByLote(undefined)).toEqual([])
    })

    it('should filter images by loteId', () => {
      const testImages: StoredImage[] = [
        { id: '1', name: 'test1.jpg', data: 'base64', loteId: 1 },
        { id: '2', name: 'test2.jpg', data: 'base64', loteId: 2 },
        { id: '3', name: 'test3.jpg', data: 'base64', loteId: 1 }
      ]
      localStorage.setItem('kapta_images', JSON.stringify(testImages))
      
      const result = listImagesByLote(1)
      expect(result).toHaveLength(2)
      expect(result.every(img => img.loteId === 1)).toBe(true)
    })
  })

  describe('addImageForLote', () => {
    it('should add new image with generated id', () => {
      const newImage = { name: 'new.jpg', data: 'base64' }
      const result = addImageForLote(1, newImage)
      
      expect(result.id).toBeDefined()
      expect(result.loteId).toBe(1)
      expect(result.name).toBe(newImage.name)
      expect(result.data).toBe(newImage.data)
    })
  })

  describe('deleteImage', () => {
    it('should delete image by id', () => {
      const testImages: StoredImage[] = [
        { id: '1', name: 'test1.jpg', data: 'base64', loteId: 1 },
        { id: '2', name: 'test2.jpg', data: 'base64', loteId: 1 }
      ]
      localStorage.setItem('kapta_images', JSON.stringify(testImages))
      
      const result = deleteImage('1')
      expect(result).toBe(true)
      
      const remaining = readImages()
      expect(remaining).toHaveLength(1)
      expect(remaining[0].id).toBe('2')
    })

    it('should return false if image not found', () => {
      const result = deleteImage('nonexistent')
      expect(result).toBe(false)
    })
  })

  describe('clearAllImages', () => {
    it('should remove all images from storage', () => {
      localStorage.setItem('kapta_images', JSON.stringify([{ id: '1', name: 'test.jpg', data: 'base64' }]))
      clearAllImages()
      expect(localStorage.getItem('kapta_images')).toBeNull()
    })
  })
})
import { 
  calculateRaceTime, 
  validateFinishPosition, 
  formatRaceTime, 
  generateRandomSpeed, 
  isValidHexColor 
} from '@/utils/raceUtils'

describe('Race Utilities', () => {
  describe('calculateRaceTime', () => {
    it('should calculate race time correctly', () => {
      const startTime = 1000
      const endTime = 2500
      
      expect(calculateRaceTime(startTime, endTime)).toBe(1500)
    })

    it('should handle same start and end time', () => {
      const time = 1000
      
      expect(calculateRaceTime(time, time)).toBe(0)
    })
  })

  describe('validateFinishPosition', () => {
    it('should validate correct positions', () => {
      expect(validateFinishPosition(1, 5)).toBe(true)
      expect(validateFinishPosition(3, 5)).toBe(true)
      expect(validateFinishPosition(5, 5)).toBe(true)
    })

    it('should invalidate incorrect positions', () => {
      expect(validateFinishPosition(0, 5)).toBe(false)
      expect(validateFinishPosition(6, 5)).toBe(false)
      expect(validateFinishPosition(-1, 5)).toBe(false)
    })
  })

  describe('formatRaceTime', () => {
    it('should format time correctly', () => {
      expect(formatRaceTime(1500)).toBe('1.50s')
      expect(formatRaceTime(2000)).toBe('2.00s')
      expect(formatRaceTime(500)).toBe('0.50s')
    })

    it('should handle zero time', () => {
      expect(formatRaceTime(0)).toBe('0.00s')
    })
  })

  describe('generateRandomSpeed', () => {
    it('should generate speed within range', () => {
      const speed = generateRandomSpeed(1, 4)
      expect(speed).toBeGreaterThanOrEqual(1)
      expect(speed).toBeLessThanOrEqual(4)
    })

    it('should use default range when no params provided', () => {
      const speed = generateRandomSpeed()
      expect(speed).toBeGreaterThanOrEqual(1)
      expect(speed).toBeLessThanOrEqual(4)
    })

    it('should handle custom ranges', () => {
      const speed = generateRandomSpeed(2, 6)
      expect(speed).toBeGreaterThanOrEqual(2)
      expect(speed).toBeLessThanOrEqual(6)
    })
  })

  describe('isValidHexColor', () => {
    it('should validate correct hex colors', () => {
      expect(isValidHexColor('#FF5733')).toBe(true)
      expect(isValidHexColor('#000000')).toBe(true)
      expect(isValidHexColor('#ffffff')).toBe(true)
      expect(isValidHexColor('#123abc')).toBe(true)
    })

    it('should invalidate incorrect hex colors', () => {
      expect(isValidHexColor('FF5733')).toBe(false)
      expect(isValidHexColor('#FF573')).toBe(false)
      expect(isValidHexColor('#FF57333')).toBe(false)
      expect(isValidHexColor('#GG5733')).toBe(false)
      expect(isValidHexColor('')).toBe(false)
    })
  })
})
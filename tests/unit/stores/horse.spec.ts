import { setActivePinia, createPinia } from 'pinia'
import { useHorseStore } from '@/stores/horse'

describe('Horse Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should have 20 horses in the list', () => {
    const store = useHorseStore()
    expect(store.horseList).toHaveLength(20)
  })

  it('should have horses with required properties', () => {
    const store = useHorseStore()
    const firstHorse = store.horseList[0]
    
    expect(firstHorse).toHaveProperty('id')
    expect(firstHorse).toHaveProperty('name')
    expect(firstHorse).toHaveProperty('color')
    expect(firstHorse).toHaveProperty('colorHex')
    expect(typeof firstHorse.name).toBe('string')
    expect(typeof firstHorse.color).toBe('string')
  })

  it('should generate random condition', () => {
    const store = useHorseStore()
    const condition = store.getRandomCondition()
    expect(condition).toBeGreaterThanOrEqual(1)
    expect(condition).toBeLessThanOrEqual(100)
    expect(Number.isInteger(condition)).toBe(true)
  })

  it('should have unique horse names', () => {
    const store = useHorseStore()
    const names = store.horseList.map(horse => horse.name)
    const uniqueNames = [...new Set(names)]
    expect(uniqueNames).toHaveLength(names.length)
  })

  it('should have valid color hex codes', () => {
    const store = useHorseStore()
    const hexRegex = /^#[0-9A-Fa-f]{6}$/
    store.horseList.forEach(horse => {
      expect(horse.colorHex).toMatch(hexRegex)
    })
  })
})
import { setActivePinia, createPinia } from 'pinia'
import { useProgramStore } from '@/stores/program'
import { useHorseStore } from '@/stores/horse'

describe('Program Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should initialize with correct default state', () => {
    const store = useProgramStore()
    
    expect(store.currentLap).toBe(1)
    expect(store.laps).toHaveLength(6)
    expect(store.isProgramGenerated).toBe(false)
  })

  it('should generate random horse lists for all laps', () => {
    const store = useProgramStore()
    store.regenerateAllHorseLists()
    
    expect(store.isProgramGenerated).toBe(true)
    
    store.laps.forEach(lap => {
      expect(lap.horseList).toHaveLength(10)
    })
  })

  it('should have proper lap structure', () => {
    const store = useProgramStore()
    const firstLap = store.laps[0]
    expect(firstLap).toHaveProperty('id')
    expect(firstLap).toHaveProperty('name')
    expect(firstLap).toHaveProperty('distance')
    expect(firstLap).toHaveProperty('horseList')
  })

  it('should set current lap results correctly', () => {
    const store = useProgramStore()
    store.regenerateAllHorseLists()
    const mockResults = [
      { 
        position: 1, 
        horse: { id: 1, name: 'Test Horse', color: 'Black', colorHex: '#000000' }, 
        laneNumber: 1, 
        time: 1000 
      },
      { 
        position: 2, 
        horse: { id: 2, name: 'Test Horse 2', color: 'White', colorHex: '#FFFFFF' }, 
        laneNumber: 2, 
        time: 1500 
      }
    ]
    store.setCurrentLapResults(mockResults)
    const currentLap = store.laps[0]
    expect(currentLap.raceResults).toEqual(mockResults)
  })

  it('should advance to next lap', () => {
    const store = useProgramStore()
    const initialLap = store.currentLap
    store.nextLap()
    expect(store.currentLap).toBe(initialLap + 1)
  })

  it('should not advance beyond lap 6', () => {
    const store = useProgramStore()
    store.currentLap = 6
    store.nextLap()
    expect(store.currentLap).toBe(6)
  })

  it('should generate different horse lists for each lap', () => {
    const store = useProgramStore()
    store.regenerateAllHorseLists()
    const lap1Horses = store.laps[0].horseList.map((h: any) => h.id)
    const lap2Horses = store.laps[1].horseList.map((h: any) => h.id)
    const identical = JSON.stringify(lap1Horses) === JSON.stringify(lap2Horses)
    expect(identical).toBe(false)
  })
})
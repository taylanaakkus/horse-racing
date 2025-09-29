import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useHorseStore, type Horse } from './horse'

export interface Lap {
  id: number
  name: string
  distance: string
  horseList: Horse[]
  raceResults?: RaceResult[]
}

export interface RaceResult {
  position: number
  horse: Horse
  laneNumber: number
  time: number
}

export const useProgramStore = defineStore('program', () => {
  const generateRandomHorseList = (count: number = 10): Horse[] => {
    const horseStore = useHorseStore()
    const allHorses = [...horseStore.horseList]
    const shuffled = allHorses.sort(() => Math.random() - 0.5)
    return shuffled.slice(0, count)
  }

  const laps = ref<Lap[]>([
    {
      id: 1,
      name: 'Lap 1',
      distance: '1200m',
      horseList: []
    },
    {
      id: 2,
      name: 'Lap 2',
      distance: '1400m',
      horseList: []
    },
    {
      id: 3,
      name: 'Lap 3',
      distance: '1600m',
      horseList: []
    },
    {
      id: 4,
      name: 'Lap 4',
      distance: '1800m',
      horseList: []
    },
    {
      id: 5,
      name: 'Lap 5',
      distance: '2000m',
      horseList: []
    },
    {
      id: 6,
      name: 'Lap 6',
      distance: '2200m',
      horseList: []
    }
  ])

  const currentLap = ref(1)
  const isProgramGenerated = ref(false)
  const isRaceProgramRunning = ref(false)

  // regenerate all race programs
  const regenerateAllHorseLists = () => {
    laps.value.forEach(lap => {
      lap.horseList = generateRandomHorseList(10)
      lap.raceResults = undefined
    })
    isProgramGenerated.value = true
    isRaceProgramRunning.value = false
    currentLap.value = 1
  }

  const setCurrentLapResults = (results: RaceResult[]) => {
    const currentLapData = laps.value.find(lap => lap.id === currentLap.value)
    if (currentLapData) {
      currentLapData.raceResults = results
    }
  }

  const nextLap = () => {
    if (currentLap.value < 6) {
      currentLap.value += 1
    }
  }

  const startRaceProgram = () => {
    isRaceProgramRunning.value = true
  }

  const finishRaceProgram = () => {
    isRaceProgramRunning.value = false
  }

  return {
    laps,
    currentLap,
    isProgramGenerated,
    isRaceProgramRunning,
    generateRandomHorseList,
    regenerateAllHorseLists,
    setCurrentLapResults,
    nextLap,
    startRaceProgram,
    finishRaceProgram
  }
})
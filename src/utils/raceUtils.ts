// Racing mechanics utility functions
export function calculateRaceTime(startTime: number, endTime: number): number {
  return endTime - startTime
}

export const validateFinishPosition = (position: number, totalHorses: number): boolean => {
  return position >= 1 && position <= totalHorses
}

export const formatRaceTime = (timeInMs: number): string => {
  const seconds = (timeInMs / 1000).toFixed(2)
  return `${seconds}s`
}

export const generateRandomSpeed = (min: number = 1, max: number = 4): number => {
  return Math.random() * (max - min) + min
}

export const isValidHexColor = (color: string): boolean => {
  const hexRegex = /^#[0-9A-Fa-f]{6}$/
  return hexRegex.test(color)
}
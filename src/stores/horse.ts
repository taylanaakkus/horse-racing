import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Horse {
  id: number
  name: string
  color: string
  colorHex: string
}

export const useHorseStore = defineStore('horse', () => {
  const horseList = ref<Horse[]>([
    { id: 1, name: 'Thunder', color: 'Brown', colorHex: '#8B4513' },
    { id: 2, name: 'Lightning', color: 'Black', colorHex: '#000000' },
    { id: 3, name: 'Storm', color: 'Gray', colorHex: '#808080' },
    { id: 4, name: 'Fire', color: 'Red', colorHex: '#FF0000' },
    { id: 5, name: 'Wind', color: 'Green', colorHex: '#008000' },
    { id: 6, name: 'Star', color: 'Yellow', colorHex: '#FFFF00' },
    { id: 7, name: 'Eagle', color: 'Brown', colorHex: '#A0522D' },
    { id: 8, name: 'Spirit', color: 'Brown', colorHex: '#8B4513' },
    { id: 9, name: 'Blaze', color: 'Orange', colorHex: '#FFA500' },
    { id: 10, name: 'Shadow', color: 'Black', colorHex: '#000000' },
    { id: 11, name: 'Flash', color: 'Silver', colorHex: '#C0C0C0' },
    { id: 12, name: 'Arrow', color: 'Brown', colorHex: '#8B4513' },
    { id: 13, name: 'Comet', color: 'Pink', colorHex: '#FFC0CB' },
    { id: 14, name: 'Rocket', color: 'Blue', colorHex: '#0000FF' },
    { id: 15, name: 'Meteor', color: 'Gray', colorHex: '#808080' },
    { id: 16, name: 'Tiger', color: 'Orange', colorHex: '#FFA500' },
    { id: 17, name: 'Lion', color: 'Yellow', colorHex: '#FFFF00' },
    { id: 18, name: 'Falcon', color: 'Brown', colorHex: '#8B4513' },
    { id: 19, name: 'Phoenix', color: 'Red', colorHex: '#FF0000' },
    { id: 20, name: 'Champion', color: 'Purple', colorHex: '#800080' }
  ])

  // get random condition number for horses
  const getRandomCondition = () => {
    return Math.floor(Math.random() * 100) + 1
  }

  return {
    horseList,
    getRandomCondition
  }
})
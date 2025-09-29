<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { computed } from 'vue'
import { useProgramStore } from '../../../stores/program'
import RaceResultList from './List.vue'

const programStore = useProgramStore()

const completedLaps = computed(() => {
  return programStore.laps.filter(lap => lap.raceResults && lap.raceResults.length > 0)
})
</script>
<template>
  <div class="w-72 flex flex-col h-full">
    <div class="bg-green-600 py-2 px-6 items-center border-1 border-black flex justify-between">
      <h1 class="text-black">Result</h1>
    </div>
    <div class="max-h-[36rem] overflow-y-auto flex-1">
      <RaceResultList 
        v-for="lap in completedLaps" 
        :key="lap.id" 
        :lapName="lap.name + ' - ' + lap.distance"
        :raceResults="lap.raceResults"
      />
      <div v-if="completedLaps.length === 0" class="py-8 px-6 text-center text-gray-500">
        No completed laps yet
      </div>
    </div>
  </div>
</template>
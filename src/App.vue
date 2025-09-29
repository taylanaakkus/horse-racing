<script setup lang="ts">
import { ref } from 'vue'
import Header from './components/Header.vue'
import HorseList from './components/HorseList.vue'
import HorseRace from './components/HorseRace.vue'
import RaceProgram from './components/Race/Program/index.vue'
import RaceResult from './components/Race/Result/index.vue'
import { useProgramStore } from '@/stores/program'

const programStore = useProgramStore()
const horseRaceRef = ref(null)

const handleStartPause = () => {
  if (horseRaceRef.value) {
    horseRaceRef.value.handleStartPause()
  }
}
</script>
<template>
  <header>
    <div class="wrapper">
      <Header @startPause="handleStartPause" class="mb-8" />
      <div class="flex gap-5">
        <HorseList />
        <HorseRace ref="horseRaceRef" />
        <RaceProgram v-if="programStore.isProgramGenerated" />
        <RaceResult v-if="programStore.isProgramGenerated" />
      </div>
    </div>
  </header>
</template>
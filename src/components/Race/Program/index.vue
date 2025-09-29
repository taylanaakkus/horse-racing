<script setup lang="ts">
import { useProgramStore } from '@/stores/program'
import RaceProgramList from './List.vue'

const programStore = useProgramStore()
</script>
<template>
  <div class="w-72">
    <div class="bg-blue-400 py-2 px-6 items-center border-1 border-black flex justify-between">
      <h1 class="text-black">Program</h1>
    </div>
    <div class="max-h-[36rem] overflow-y-auto flex-1">
      <RaceProgramList 
        v-for="lap in programStore.laps" 
        :key="lap.id" 
        :lap="lap"
      />
    </div>
  </div>
</template>
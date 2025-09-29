<script setup lang="ts">
import { useProgramStore } from '@/stores/program'

const programStore = useProgramStore()

const emit = defineEmits<{
  generate: []
  startPause: []
}>()

const handleGenerate = () => {
  programStore.regenerateAllHorseLists()
  emit('generate')
}
</script>

<template>
  <div class="bg-red-200 py-2 px-6 flex justify-between items-center border-1 border-black">
    <h1 class="text-black">Horse Racing</h1>
    <div class="flex gap-2">
        <button class="bg-gray-200 hover:bg-gray-300 text-black py-1 px-3 rounded-sm" :disabled="programStore.isRaceProgramRunning" @click="handleGenerate">
            Generate Program
        </button>
        <button class="bg-gray-200 hover:bg-gray-300 text-black py-1 px-3 rounded-sm" @click="emit('startPause')">
            Start / Pause
        </button>
    </div>
  </div>
</template>

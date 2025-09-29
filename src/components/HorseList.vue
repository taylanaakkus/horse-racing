<script setup lang="ts">
import { computed } from 'vue'
import { useHorseStore } from '@/stores/horse'

const horseStore = useHorseStore()
const debugMode = false;
const isLoading = false;

const horsesWithCondition = computed(() => {
  return horseStore.horseList.map(horse => {
    return {
      ...horse,
      condition: horseStore.getRandomCondition(),
    }
  })
})
</script>

<template>
  <div class="w-72">
    <div class="bg-yellow-200 py-2 px-6 items-center border-1 border-black flex justify-between">
      <h1 class="text-black">Horse List (1-20)</h1>
    </div>
    <div class="max-h-[36rem] overflow-y-auto">
      <table class="min-w-full bg-white border border-gray-300">
        <thead class="bg-gray-100">
          <tr>
            <th class="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b border-r">Name</th>
            <th class="px-2 py-2 text-left text-sm font-semibold text-gray-700 border-b border-r">Condition</th>
            <th class="px-2 py-2 text-left text-sm font-semibold text-gray-700 border-b">Color</th>
          </tr>
        </thead>
        <tbody>
          <tr class="hover:bg-gray-50" v-for="horse in horsesWithCondition" :key="horse.id">
            <td class="px-4 py-2 text-sm text-gray-900 border-b border-r">{{ horse.name }}</td>
            <td class="px-4 py-2 text-sm border-b border-r"> {{ horse.condition }}</td>
            <td class="px-4 py-2 text-sm border-b">
              <span :style="{ color: horse.colorHex }">{{ horse.color }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

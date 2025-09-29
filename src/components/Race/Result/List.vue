<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { RaceResult } from '../../../stores/program'
defineProps<{
  lapName: string
  raceResults?: RaceResult[]
}>()
</script>
<template>
  <div class="w-72">
    <div class="bg-orange-400 py-2 px-6 items-center border-1 border-black flex justify-between">
      <h1 class="text-black">{{ lapName }}</h1>
    </div>
    <div class="max-h-[36rem] overflow-y-auto">
      <table class="min-w-full bg-white border border-gray-300">
        <thead class="bg-gray-100">
          <tr>
            <th class="w-10 px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b border-r">Position</th>
            <th class="px-2 py-2 text-left text-sm font-semibold text-gray-700 border-b border-r">Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="hover:bg-gray-50" v-for="result in raceResults" :key="result.position">
            <td class="px-4 py-2 text-sm text-gray-900 border-b border-r font-bold">{{ result.position }}</td>
            <td class="px-4 py-2 text-sm border-b border-r">{{ result.horse.name }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

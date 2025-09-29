<script setup lang="ts">
import { ref, computed } from "vue";
import { useProgramStore } from "@/stores/program";
import HorseSvg from "@/assets/images/horse.svg";

const programStore = useProgramStore()
const isRacing = ref(false);
const horsePositions = ref({});
const horseSpeeds = ref({});
const raceResults = ref([]);
const raceStartTime = ref(0);
const isRaceFinished = ref(false);

const currentLapData = computed(() => {
  return programStore.laps.find(lap => lap.id === programStore.currentLap)
})

const racingHorses = computed(() => {
  return currentLapData.value?.horseList || []
})

// animate horse movement
const animateHorse = (horseId, horse) => {
  if (!horseSpeeds.value[horseId]) {
    horseSpeeds.value[horseId] = Math.random() * 3 + 1;
  }
  
  const speed = horseSpeeds.value[horseId];
  const maxPosition = 800;
  
  const animate = () => {
    if (!isRacing.value) return;
    
    if (horsePositions.value[horseId] < maxPosition) {
      horsePositions.value[horseId] += speed;
      requestAnimationFrame(animate);
    } else {
      const finishTime = Date.now() - raceStartTime.value;
      const currentPosition = raceResults.value.length + 1;
      
      raceResults.value.push({
        position: currentPosition,
        horse: horse,
        laneNumber: horseId,
        time: finishTime
      });
      

      if (raceResults.value.length === racingHorses.value.length) {
        isRaceFinished.value = true;
        isRacing.value = false;
        
        programStore.setCurrentLapResults(raceResults.value);

        setTimeout(() => {
          if (programStore.currentLap < 6) {
            programStore.nextLap();
            resetCurrentRace();
            setTimeout(() => {
              if (!isRacing.value) {
                startNewRace();
              }
            }, 500);
          } else {
            programStore.finishRaceProgram();
          }
        }, 2000);
      }
    }
  };
  animate();
};

const resetRace = () => {
  console.log('Resetting race...');
  isRacing.value = false;
  isRaceFinished.value = false;
  raceResults.value = [];
  raceStartTime.value = 0;
  horseSpeeds.value = {};
  
  racingHorses.value.forEach((horse, index) => {
    const laneNumber = index + 1
    horsePositions.value[laneNumber] = 0;
  });
};

const resetCurrentRace = () => {
  isRacing.value = false;
  isRaceFinished.value = false;
  raceResults.value = [];
  raceStartTime.value = 0;
  horseSpeeds.value = {};
  
  racingHorses.value.forEach((horse: any, index: number) => {
    const laneNumber = index + 1;
    horsePositions.value[laneNumber] = 0;
  });
};

// start new race with animations
const startNewRace = () => {
  if (!currentLapData.value || racingHorses.value.length === 0) return;
  
  if (programStore.currentLap === 1 && !programStore.isRaceProgramRunning) {
    programStore.startRaceProgram();
  }
  
  isRacing.value = true;
  isRaceFinished.value = false;
  raceStartTime.value = Date.now();
  
  racingHorses.value.forEach((horse: any, index: number) => {
    const laneNumber = index + 1;
    horsePositions.value[laneNumber] = 0;
    animateHorse(laneNumber, horse);
  });
};

// handle race start/pause button
const handleStartPause = () => {
  if (isRacing.value) {
    isRacing.value = false;
  } else if (isRaceFinished.value && programStore.currentLap >= 6) {
    programStore.currentLap = 1;
    programStore.finishRaceProgram();
    resetRace();
  } else {
    if (raceStartTime.value === 0) {
      startNewRace();
    } else {
      isRacing.value = true;
      racingHorses.value.forEach((horse: any, index: number) => {
        const laneNumber = index + 1;
        if (!raceResults.value.some((result: any) => result.laneNumber === laneNumber)) {
          animateHorse(laneNumber, horse);
        }
      });
    }
  }
};

defineExpose({
  isRacing,
  isRaceFinished,
  handleStartPause
});
</script>

<template>
  <div class="flex flex-col w-2/4" v-if="programStore.isProgramGenerated">
    <div class="flex flex-col" v-if="currentLapData">
      <div class="flex" v-for="(horse, index) in racingHorses" :key="horse.id">
        <div
          class="bg-green-800 text-white border-white border-1 w-12 h-12 flex items-center justify-center flex-shrink-0"
        >
          <span class="transform -rotate-90 text-sm">{{ index + 1 }}</span>
        </div>
        <div
          :class="['border-t-1 border-dashed border-black flex-1 h-12 relative overflow-hidden bg-green-50', index === racingHorses.length - 1 && 'border-b-1']"
        >
          <div 
            class="transition-transform duration-100 ease-linear flex items-center mt-2"
            :style="{ 
              transform: `translateX(${horsePositions[index + 1] || 0}px)`,
              color: horse.colorHex 
            }"
          >
            <span class="text-xs font-bold w-16 whitespace-nowrap overflow-hidden text-ellipsis">{{ horse.name }}</span>
            <img :src="HorseSvg" alt="Horse" class="w-8 h-8" />
          </div>
        </div>
        <div class="w-2 bg-red-500 flex-shrink-0"></div>
      </div>
    </div>
    <div class="flex justify-between mt-2 text-red-500" v-if="currentLapData">
       <div>{{ currentLapData.name }} - {{ currentLapData.distance }}</div>
       <div>FINISH</div>
    </div>
  </div>
</template>

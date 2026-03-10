<script setup lang="ts">
import { useUiStore } from '@/composables/useUiStore';
const uiStore = useUiStore();
</script>

<template>
  <transition name="fade">
    <div v-if="uiStore.notification" class="toast">{{ uiStore.notification }}</div>
  </transition>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>

<script setup lang="ts">
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useFinanceStore } from '@/stores/finance';
import { useUiStore } from '@/composables/useUiStore';
import AppShell from '@/components/layout/AppShell.vue';

const financeStore = useFinanceStore();
const uiStore = useUiStore();
const route = useRoute();

onMounted(async () => {
  await financeStore.init();
});

watch(
  () => route.meta.title,
  (title) => {
    uiStore.setTitle(String(title ?? 'FinanceFlow'));
  },
  { immediate: true },
);

watch(
  () => financeStore.settings.theme,
  (theme) => {
    document.documentElement.dataset.theme = theme;
  },
  { immediate: true },
);
</script>

<template>
  <AppShell>
    <router-view />
  </AppShell>
</template>

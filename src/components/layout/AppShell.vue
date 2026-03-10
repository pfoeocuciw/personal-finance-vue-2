<script setup lang="ts">
import SidebarNav from './SidebarNav.vue';
import TopBar from './TopBar.vue';
import ToastNotice from '@/components/common/ToastNotice.vue';
</script>

<template>
  <div class="app-shell">
    <SidebarNav />
    <main class="content">
      <TopBar />
      <slot />
    </main>
    <ToastNotice />
  </div>
</template>

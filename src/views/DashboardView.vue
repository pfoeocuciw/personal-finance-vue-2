<script setup lang="ts">
import SummaryCards from '@/components/dashboard/SummaryCards.vue';
import RecentTransactions from '@/components/dashboard/RecentTransactions.vue';
import BudgetOverview from '@/components/dashboard/BudgetOverview.vue';
</script>

<template>
  <div>
    <SummaryCards />
    <div class="layout-grid">
      <RecentTransactions />
      <BudgetOverview />
    </div>
  </div>
</template>

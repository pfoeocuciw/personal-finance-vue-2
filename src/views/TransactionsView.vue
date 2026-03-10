<script setup lang="ts">
import TransactionForm from '@/components/transactions/TransactionForm.vue';
import TransactionTable from '@/components/transactions/TransactionTable.vue';
</script>

<template>
  <div class="layout-grid" style="grid-template-columns: 1fr;">
    <TransactionForm />
    <TransactionTable />
  </div>
</template>

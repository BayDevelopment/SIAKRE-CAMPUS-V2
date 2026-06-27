<script setup>
import AppNavbar from './components/AppNavbar.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <div class="min-vh-100 d-flex flex-column">
    <AppNavbar />

    <main class="flex-grow-1">
      <RouterView />
    </main>

    <AppFooter />
  </div>
</template>

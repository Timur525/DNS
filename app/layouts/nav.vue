<script setup lang="ts">
import LeftNav from '~/components/LeftNav.vue'
</script>

<template>
  <div :class="$cls.wrapper">
    <LeftNav />
    <slot />
  </div>
</template>

<style module="$cls" lang="scss">
.wrapper {
  display: flex;
  gap: 12px;
  align-items: stretch;
  min-height: calc(100vh - 48px);
}
</style>

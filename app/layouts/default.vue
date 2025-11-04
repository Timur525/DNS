<script setup lang="ts"></script>

<template>
  <div :class="$style.wrapper">
    <slot />
  </div>
</template>

<style module="$style" lang="scss">
.wrapper {
  padding: 1.5rem 1.25rem;
}
</style>

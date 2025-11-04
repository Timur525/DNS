<script lang="ts" setup>
import ApplicationList from '@/components/ApplicationList.vue'
import { onMounted } from 'vue'
import { useTable } from '@/composables/useTable'
import LayoutWrapper from '~/components/LayoutWrapper.vue'

const { table, load, send } = useTable()

const isInitialLoad = ref(true)

onMounted(async () => {
  await load()
  isInitialLoad.value = false
})

async function onSend(id: number): Promise<void> {
  await send(id)
}
</script>
<template>
  <NuxtLayout name="nav">
    <div :class="$cls.main">
      <LayoutWrapper title="Заявки">
        <div v-if="isInitialLoad" :class="$cls.loading">
          Загрузка списка сообщений...
        </div>
        <div v-else>
          <ApplicationList :rows="table" :on-send="onSend" />
        </div>
      </LayoutWrapper>
    </div>
  </NuxtLayout>
</template>

<style module="$cls" lang="scss">
@use '@/assets/scss/_variables' as *;

.main {
  background: $color-bg-secondary;
  border-radius: $radius-middle;
  box-shadow: $shadow;
}
</style>

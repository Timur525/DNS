<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductList from '~/components/ProductList.vue'
import { useProducts } from '@/composables/useProducts'

const route = useRoute()
const router = useRouter()
const idParam = route.query.id

if (!idParam) {
  router.push('/')
}
const id = Number(idParam)
const { products, load, updateProduct, validateAll, saveToLocal } =
  useProducts(id)

const errors = ref<Record<number, Record<string, string>>>({})

const isInitialLoad = ref(true)

onMounted(async () => {
  await load()
  isInitialLoad.value = false
})

function onUpdate(payload: Product): void {
  const parsedPrice = payload.price
  const parsedQuantity = payload.quantity

  updateProduct(payload.id, {
    price: Number(parsedPrice),
    quantity: Number(parsedQuantity),
    color: payload.color,
  })
}

async function onSave(): Promise<void> {
  const res = validateAll()

  errors.value = res.errors
  if (!res.valid) {
    return
  }

  saveToLocal()
  router.push('/')
}
</script>

<template>
  <div :class="$cls.main">
    <LayoutWrapper title="Товары" :path-back="'/'">
      <div v-if="isInitialLoad" :class="$cls.loading">Загрузка товаров...</div>
      <div v-else>
        <div :class="$cls.wrapper_btn">
          <button :class="[$cls.button, $cls.primary]" @click="onSave">
            Сохранить
          </button>
        </div>
        <table :class="$cls.table">
          <thead>
            <tr :class="$cls.header">
              <th :class="$cls.header_th">Название</th>
              <th :class="$cls.header_th">Количество</th>
              <th :class="$cls.header_th">Цена</th>
              <th :class="$cls.header_th">Цвет</th>
            </tr>
          </thead>
          <tbody v-for="p in products" :key="p.id">
            <ProductList
              :product="p"
              :errors="errors[p.id] || {}"
              @update="onUpdate"
            />
          </tbody>
        </table>
      </div>
    </LayoutWrapper>
  </div>
</template>

<style module="$cls" lang="scss">
@use '@/assets/scss/_variables' as *;

.main {
  background: $color-bg-secondary;
  border-radius: $radius-middle;
  box-shadow: $shadow;
}

.wrapper_btn {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
}

.table {
  border-radius: $radius-small;
  border: 1px solid #eae8e8;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  width: 100%;
}

.header {
  background-color: $color-bg-primary;

  &_th {
    padding: 16px 20px;
    font-size: 14px;
    line-height: 130%;
    color: $color-text-tertiaty;
    text-align: left;
    border-bottom: 1px solid #eae8e8;
  }
}
</style>

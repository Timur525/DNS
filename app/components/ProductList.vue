<script lang="ts" setup>
import { reactive } from 'vue'

const props = defineProps<{
  product: Product
  errors: Record<string, string>
}>()

const emit = defineEmits(['update'])

const local = reactive({
  price: String(props.product.price),
  quantity: String(props.product.quantity),
  color: props.product.color,
})

function emitUpdate(): void {
  emit('update', {
    id: props.product.id,
    price: local.price,
    quantity: local.quantity,
    color: local.color,
  })
}

function onQuantityUpdate(value: string): void {
  local.quantity = value
  emitUpdate()
}

function onPriceUpdate(value: string): void {
  local.price = value
  emitUpdate()
}
</script>

<template>
  <tr :class="$cls.row">
    <td :class="$cls.row_td">{{ product.name }}</td>
    <td :class="$cls.row_td">
      <CustomInput
        v-model="local.quantity"
        :error="errors.quantity"
        type="text"
        placeholder="0"
        @update:model-value="onQuantityUpdate"
      />
    </td>
    <td :class="$cls.row_td">
      <CustomInput
        v-model="local.price"
        :error="errors.price"
        placeholder="0.00"
        type="text"
        @update:model-value="onPriceUpdate"
      />
    </td>
    <td :class="$cls.row_td">
      <select v-model="local.color" :class="$cls.input" @change="emitUpdate">
        <option value="white">Белый</option>
        <option value="black">Черный</option>
        <option value="red">Красный</option>
        <option value="green">Зеленый</option>
      </select>
    </td>
  </tr>
</template>

<style module="$cls" lang="scss">
@use '@/assets/scss/_variables' as *;

.row {
  &_td {
    padding: 16px 20px;
    font-size: 16px;
    line-height: 24px;
    color: $color-text-secondary;
    border-bottom: 1px solid #eae8e8;
  }
}

.input {
  padding: 8px 12px;
  border: 1px solid $color-border;
  border-radius: $radius-small;
  font-size: 14px;
  min-width: 200px;
  max-width: 100%;
  width: 100%;

  &_error {
    border-color: red;
  }
}
</style>

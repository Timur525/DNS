<script lang="ts" setup>
import { defineProps } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{
  rows: TableDataApplication
  onSend: (id: number) => Promise<void>
}>()

const router = useRouter()

const status: Record<string, string> = {
  active: 'Активна',
  draft: 'Черновик',
}

const result: Record<string, string> = {
  in_processing: 'В обработке',
}

function goEdit(id: number): void {
  router.push({ path: '/edit', query: { id: String(id) } })
}

async function send(id: number): Promise<void> {
  await props.onSend(id)
}
</script>

<template>
  <table :class="$cls.table">
    <thead>
      <tr :class="$cls.header">
        <th :class="$cls.header_th">Номер</th>
        <th :class="$cls.header_th">Статус</th>
        <th :class="$cls.header_th">Результат</th>
        <th :class="$cls.header_th">Дата создания</th>
        <th :class="$cls.header_th">Действие</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="row in rows"
        :key="row.id"
        :class="[$cls.row, row.hasLocal && $cls.has_local]"
      >
        <td :class="$cls.row_td">{{ row.id }}</td>
        <td :class="$cls.row_td">
          <span :class="[$cls.status, $cls?.[row.status]]">
            {{ status[row.status] }}
          </span>
        </td>
        <td :class="[$cls.row_td, $cls.row_result]">
          {{ result[row.result] }}
        </td>
        <td :class="$cls.row_td">{{ row.createdAt }}</td>
        <td :class="$cls.row_td">
          <button
            v-if="row.hasLocal"
            :class="[$cls.button, $cls.primary]"
            @click="() => send(row.id)"
          >
            Отправить
          </button>
          <button
            v-else
            :class="[$cls.button, $cls.outline]"
            @click="() => goEdit(row.id)"
          >
            Редактировать
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style module="$cls" lang="scss">
@use '@/assets/scss/_variables' as *;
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

.row {
  &_td {
    padding: 16px 20px;
    font-size: 16px;
    line-height: 24px;
    color: $color-text-secondary;
    border-bottom: 1px solid #eae8e8;
  }

  &.has_local {
    background: rgba(255, 247, 218, 0.7);
  }

  &_result {
    color: $color-text-tertiaty;
  }

  &:last-child {
    .row_td {
      border: none;
    }
  }
}

.status {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;

  &.active {
    color: #30b25d;
    background: #ebffed;
  }

  &.draft {
    color: #767676;
    background: #cfcfcf;
  }
}
</style>

import { ref } from 'vue'
import { useApi } from './useApi'
import { useLocalStorage } from './useLocalStorage'

type SendResponse = { success: true } | { success: false; message: string }

interface UseTableReturn {
  table: Ref<TableDataApplication>
  load: () => Promise<void>
  send: (id: number) => Promise<SendResponse>
}

export function useTable(): UseTableReturn {
  const { getTableData, sendApplication } = useApi()
  const { loadApp, removeApp } = useLocalStorage()

  const table = ref<TableDataApplication>([])

  async function load(): Promise<void> {
    try {
      table.value = await getTableData()
      table.value = table.value.map(row => ({
        ...row,
        hasLocal: !!loadApp(row.id),
      }))
    } catch (e) {
      console.error('Ошибка получения списка заявок', e)
    }
  }

  async function send(id: number): Promise<SendResponse> {
    const local = loadApp(id)

    if (!local) {
      return { success: false, message: 'Нет данных для отправки' }
    }

    await sendApplication({ id, products: local })

    removeApp(id)

    await load()

    return { success: true }
  }

  return { table, load, send }
}

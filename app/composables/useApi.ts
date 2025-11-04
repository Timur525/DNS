interface SendApplicationResponse {
  success: boolean
}

interface UseApiReturn {
  getTableData: () => Promise<TableDataApplication>
  getProducts: () => Promise<ProductList>
  sendApplication: (payload: ProductSend) => Promise<SendApplicationResponse>
}

export function useApi(): UseApiReturn {
  async function getTableData(): Promise<TableDataApplication> {
    const res = await $fetch('/api/table-data')
    return res
  }

  async function getProducts(): Promise<ProductList> {
    const res = await $fetch('/api/products')
    return res
  }

  async function sendApplication(
    payload: ProductSend
  ): Promise<SendApplicationResponse> {
    const res = await $fetch('/api/send', { method: 'POST', body: payload })
    return res
  }

  return { getTableData, getProducts, sendApplication }
}

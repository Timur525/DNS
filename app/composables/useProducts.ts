import { ref } from 'vue'
import { useApi } from './useApi'
import { useLocalStorage } from './useLocalStorage'

interface ProductPatch {
  quantity?: number
  price?: number
  color?: string
}

interface ValidationErrors {
  [productId: number]: {
    quantity?: string
    price?: string
    color?: string
  }
}

interface ValidationResult {
  valid: boolean
  errors: ValidationErrors
}

interface UseProductsReturn {
  products: Ref<ProductList>
  load: () => Promise<void>
  updateProduct: (id: number, patch: ProductPatch) => void
  validateAll: () => ValidationResult
  saveToLocal: () => void
}

export function useProducts(appId: number | string): UseProductsReturn {
  const { getProducts } = useApi()
  const { saveApp, loadApp } = useLocalStorage()

  const products = ref<ProductList>([])

  async function load(): Promise<void> {
    const local = loadApp(appId)

    if (local) {
      products.value = local
      return
    }

    try {
      const res = await getProducts()

      products.value = res.map((p: Product) => p)

      saveApp(appId, products.value)
    } catch (e) {
      console.error('Ошибка получения списка продуктов', e)
    }
  }

  function updateProduct(id: number, patch: ProductPatch): void {
    products.value = products.value.map(p =>
      p.id === id ? { ...p, ...patch } : p
    )
  }

  function validateAll(): ValidationResult {
    const errors: Record<number, Record<string, string>> = {}
    const int = /^\d+$/
    const decimal = /^\d+(\.\d+)?$/
    const allowedColors = ['red', 'green', 'white', 'black']

    for (const p of products.value) {
      const rowErrors: Record<string, string> = {}

      if (p.quantity === 0 || !int.test(String(p.quantity))) {
        rowErrors.quantity = 'Неверный формат'
      }

      if (p.price === 0 || !decimal.test(String(p.price))) {
        rowErrors.price = 'Неверный формат'
      }

      if (!p.color || !allowedColors.includes(p.color)) {
        rowErrors.color = 'Недопустимое значение'
      }

      if (Object.keys(rowErrors).length) {
        errors[p.id] = rowErrors
      }
    }

    return { valid: Object.keys(errors).length === 0, errors }
  }

  function saveToLocal(): void {
    saveApp(appId, products.value)
  }

  return { products, load, updateProduct, validateAll, saveToLocal }
}

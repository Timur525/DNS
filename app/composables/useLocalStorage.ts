interface LocalStorageActions {
  saveApp(id: number | string, data: ProductList): void
  loadApp(id: number | string): ProductList | null
  removeApp(id: number | string): void
}

export function useLocalStorage(): LocalStorageActions {
  function keyForApp(id: number | string): string {
    return `application_${id}`
  }

  function saveApp(id: number | string, data: ProductList): void {
    localStorage.setItem(keyForApp(id), JSON.stringify(data))
  }

  function loadApp(id: number | string): ProductList | null {
    try {
      const raw = localStorage.getItem(keyForApp(id))
      if (!raw) return null

      return JSON.parse(raw)
    } catch (e) {
      console.error('Ошибка получения данных из localStorage', e)
      return null
    }
  }

  function removeApp(id: number | string): void {
    try {
      localStorage.removeItem(keyForApp(id))
    } catch (e) {
      console.error('Ошибка удаления из localStorage', e)
    }
  }

  return { saveApp, loadApp, removeApp }
}

import { defineEventHandler, readBody } from 'h3'

export default defineEventHandler(async event => {
  const body = await readBody(event)
  console.info('Получено тело запроса', body)
  return { success: true }
})

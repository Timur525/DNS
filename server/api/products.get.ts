import { defineEventHandler } from 'h3'

export default defineEventHandler(async () => {
  await new Promise(resolve => setTimeout(resolve, 2000))
  return [
    {
      id: 1,
      name: 'iPhone 16 Pro Max 256',
      price: 123.45,
      quantity: 1,
      color: 'red',
    },
    {
      id: 2,
      name: 'iPhone 16 Pro Max 256',
      price: 678.9,
      quantity: 3,
      color: 'white',
    },
    {
      id: 3,
      name: 'iPhone 16 Pro Max 256',
      price: 55.5,
      quantity: 2,
      color: 'black',
    },
  ]
})

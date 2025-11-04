import { defineEventHandler } from 'h3'

export default defineEventHandler(async () => [
  {
    id: 1,
    status: 'draft',
    result: 'in_processing',
    createdAt: 'Aug 16, 2025',
  },
  {
    id: 2,
    status: 'active',
    result: 'in_processing',
    createdAt: 'Aug 16, 2025',
  },
])

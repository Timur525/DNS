interface RowDataApplication {
  id: number
  status: string
  result: string
  createdAt: string
  hasLocal?: boolean
}

type TableDataApplication = RowDataApplication[]

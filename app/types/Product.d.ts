interface Product {
  id: number
  name: string
  price: number
  quantity: number
  color: string
}

type ProductList = Product[]

interface ProductSend {
  id: number
  products: ProductList
}

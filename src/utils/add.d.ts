export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

export interface Product {
  id: number
  name: string
  price: number
  image: string
}

export function addToCart(items: CartItem[], product: Product): CartItem[]
export function updateQuantity(items: CartItem[], id: number, qty: number): CartItem[]
export function removeItem(items: CartItem[], id: number): CartItem[]
export function calcTotal(items: CartItem[]): number
export function calcCount(items: CartItem[]): number

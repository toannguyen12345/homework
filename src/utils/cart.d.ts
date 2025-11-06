export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

export function calcSubtotal(items: CartItem[]): number
export function calcRemaining(subtotal: number, threshold?: number): number
export function calcProgress(subtotal: number, threshold?: number): number

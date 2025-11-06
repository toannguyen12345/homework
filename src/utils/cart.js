export const calcSubtotal = (items) => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export const calcRemaining = (subtotal, threshold = 67) => {
  return Math.max(0, threshold - subtotal)
}

export const calcProgress = (subtotal, threshold = 67) => {
  return Math.min(100, (subtotal / threshold) * 100)
}

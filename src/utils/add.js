export const addToCart = (items, product) => {
  const existing = items.find(item => item.id === product.id)
  
  if (existing) {
    return items.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  }
  
  return [
    ...items,
    {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image
    }
  ]
}

export const updateQuantity = (items, id, qty) => {
  if (qty <= 0) {
    return removeItem(items, id)
  }
  
  return items.map(item =>
    item.id === id ? { ...item, quantity: qty } : item
  )
}

export const removeItem = (items, id) => {
  return items.filter(item => item.id !== id)
}

export const calcTotal = (items) => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export const calcCount = (items) => {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

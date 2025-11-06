import React, { useState } from 'react'
import { Header } from '../components/Header'
import { ProductCard } from '../components/ProductCard'
import { MiniCart } from '../components/MiniCart'
import { addToCart, updateQuantity, removeItem, calcCount } from '../utils/add'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Cotton Long-Sleeve Crop T-shirt',
    price: 120.0,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop'
  },
  {
    id: 2,
    name: 'Premium Denim Jacket',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=500&fit=crop'
  },
  {
    id: 3,
    name: 'Classic White Sneakers',
    price: 75.0,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop'
  },
  {
    id: 4,
    name: 'Casual Summer Dress',
    price: 65.0,
    image: 'https://images.unsplash.com/photo-1595777707802-21b287e3ded3?w=400&h=500&fit=crop'
  },
  {
    id: 5,
    name: 'Wool Blend Sweater',
    price: 85.0,
    image: 'https://images.unsplash.com/photo-1556821552-5f5e8d1e7c1f?w=400&h=500&fit=crop'
  },
  {
    id: 6,
    name: 'Leather Belt',
    price: 45.0,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop'
  },
  {
    id: 7,
    name: 'Silk Scarf',
    price: 35.0,
    image: 'https://images.unsplash.com/photo-1548454528-c9f38cf4dc14?w=400&h=500&fit=crop'
  },
  {
    id: 8,
    name: 'Canvas Backpack',
    price: 55.0,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop'
  }
]

export const HomePage: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const handleAddToCart = (productId: number) => {
    const product = PRODUCTS.find(p => p.id === productId)
    if (!product) return
    setCartItems(prevItems => addToCart(prevItems, product))
  }

  const handleUpdateQuantity = (id: number, quantity: number) => {
    setCartItems(prevItems => updateQuantity(prevItems, id, quantity))
  }

  const handleRemoveItem = (id: number) => {
    setCartItems(prevItems => removeItem(prevItems, id))
  }

  const cartCount = calcCount(cartItems)

  return (
    <div className="min-h-screen bg-gray-100">
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <MiniCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
      
      <main className="max-w-7xl mx-auto px-5 py-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Featured Products</h2>
          <p className="text-base text-gray-600">Check out our latest collection</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map(product => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </main>
    </div>
  )
}

import React from 'react'
import { calcSubtotal, calcRemaining, calcProgress } from '../utils/cart'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

interface MiniCartProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemoveItem: (id: number) => void
}

const FREE_SHIPPING_THRESHOLD = 67

export const MiniCart: React.FC<MiniCartProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem
}) => {
  const subtotal = calcSubtotal(items)
  const remainingForFreeShipping = calcRemaining(subtotal, FREE_SHIPPING_THRESHOLD)
  const freeShippingPercentage = calcProgress(subtotal, FREE_SHIPPING_THRESHOLD)

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      <div className={`fixed top-0 right-0 h-screen w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 overflow-y-auto ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Shopping Cart ({items.length})</h2>
          <button 
            onClick={onClose}
            className="text-2xl text-gray-600 hover:text-gray-800 transition-colors"
          >
            ✕
          </button>
        </div>

        {subtotal < FREE_SHIPPING_THRESHOLD && (
          <div className="p-6 bg-gray-50 border-b border-gray-200">
            <div className="mb-3">
              <div className="w-full bg-gray-300 rounded-full h-2">
                <div 
                  className="bg-red-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${freeShippingPercentage}%` }}
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-gray-600">Free Shipping</span>
                <span className="text-xs text-gray-600">$0.00</span>
              </div>
            </div>
            <p className="text-sm text-gray-700">
              Spend <span className="font-semibold text-red-500">${remainingForFreeShipping.toFixed(2)}</span> more to enjoy <span className="font-semibold text-red-500">Free shipping!</span>
            </p>
          </div>
        )}

        <div className="p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Your cart is empty</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4 pb-6 border-b border-gray-200">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-20 h-24 object-cover rounded bg-gray-100"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-sm mb-1">{item.name}</h3>
                  <p className="text-red-500 font-bold mb-3">${item.price.toFixed(2)}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-gray-100 rounded opacity-50 cursor-not-allowed">
                      <button disabled className="px-2 py-1 text-gray-600">−</button>
                      <span className="px-3 py-1 text-sm font-semibold">{item.quantity}</span>
                      <button disabled className="px-2 py-1 text-gray-600">+</button>
                    </div>
                    <button 
                      onClick={() => onRemoveItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors text-lg"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 space-y-4">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" className="w-4 h-4" />
              I agree with <span className="font-semibold">Terms & Conditions</span>
            </label>

            <button className="w-full py-3 px-4 border-2 border-gray-800 text-gray-800 font-semibold rounded-full hover:bg-gray-50 transition-colors">
              View Cart
            </button>
            
            <button className="w-full py-3 px-4 bg-gray-600 text-white font-semibold rounded-full hover:bg-gray-700 transition-colors">
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}

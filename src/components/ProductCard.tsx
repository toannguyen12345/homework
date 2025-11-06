import React from 'react'

interface ProductCardProps {
  id: number
  name: string
  price: number
  image: string
  onAddToCart?: (id: number) => void
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  image,
  onAddToCart
}) => (
  <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
    <div className="relative w-full aspect-[3/4] bg-gray-100 overflow-hidden">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
      />
    </div>

    <div className="p-4">
      <h3 className="text-base font-semibold text-gray-800 mb-3 line-clamp-2 min-h-12">
        {name}
      </h3>

      <div className="mb-3">
        <span className="text-lg font-bold text-red-500">
          ${price.toFixed(2)}
        </span>
      </div>

      <button 
        className="w-full py-3 px-4 bg-gray-800 text-white rounded text-sm font-semibold hover:bg-red-500 active:scale-95 transition-all duration-200"
        onClick={() => onAddToCart?.(id)}
      >
        Add to Cart
      </button>
    </div>
  </div>
)

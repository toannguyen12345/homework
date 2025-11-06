import React from 'react'

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
}

const NAV_ITEMS = ['Home', 'Shop', 'Products', 'Pages', 'Blog']

export const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick }) => (
  <header className="sticky top-0 z-30 bg-white border-b border-gray-200 py-3 shadow-sm">
    <div className="max-w-7xl mx-auto px-5 flex justify-between items-center gap-10">
      <nav className="flex gap-8 flex-1">
        {NAV_ITEMS.map(item => (
          <a 
            key={item}
            href="#" 
            className="text-sm font-medium text-gray-800 hover:text-red-500 transition-colors flex items-center gap-1"
          >
            {item} <span className="text-xs text-gray-600">▼</span>
          </a>
        ))}
      </nav>

      <button 
        onClick={onCartClick}
        className="relative text-lg hover:scale-110 transition-transform p-1 cursor-pointer"
      >
        🛒
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </header>
)

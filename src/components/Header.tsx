import React, { useState } from 'react'
import { Menu, X, Leaf } from 'lucide-react'

interface HeaderProps {
  currentPage: string
  setCurrentPage: (page: string) => void
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', key: 'home' },
    { name: 'Articles', key: 'articles' },
    { name: 'Guides', key: 'guides' },
    { name: 'Shop', key: 'shop' },
    { name: 'About', key: 'about' },
    { name: 'Contact', key: 'contact' }
  ]

  return (
    <header className="bg-stone-100 shadow-md border-b-2 border-stone-300 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Navigation Container */}
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer"
              onClick={() => setCurrentPage('home')}
            >
              <div className="bg-emerald-600 rounded-full p-2 mr-3">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-stone-800">Wellness Trove</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-6">
              {navigation.map((item) => (
                <button
                  key={item.key}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    currentPage === item.key
                      ? 'text-emerald-600'
                      : 'text-stone-700 hover:text-emerald-600'
                  }`}
                  onClick={() => setCurrentPage(item.key)}
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-stone-700" />
            ) : (
              <Menu className="h-6 w-6 text-stone-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-stone-300">
            {navigation.map((item) => (
              <button
                key={item.key}
                className={`block w-full text-left px-3 py-2 text-base font-medium transition-colors ${
                  currentPage === item.key
                    ? 'text-emerald-600'
                    : 'text-stone-700 hover:text-emerald-600'
                }`}
                onClick={() => {
                  setCurrentPage(item.key)
                  setIsMenuOpen(false)
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

'use client'

import { useState } from 'react'
import { Menu, X, Search, User, Heart } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 로고 */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary-600">
                투자비교
              </h1>
            </div>
          </div>

          {/* 데스크톱 네비게이션 */}
          <nav className="hidden md:flex space-x-8">
            <a href="#products" className="text-gray-700 hover:text-primary-600 text-lg font-medium">
              상품비교
            </a>
            <a href="#recommendation" className="text-gray-700 hover:text-primary-600 text-lg font-medium">
              맞춤추천
            </a>
            <a href="#news" className="text-gray-700 hover:text-primary-600 text-lg font-medium">
              금융뉴스
            </a>
            <a href="#calculator" className="text-gray-700 hover:text-primary-600 text-lg font-medium">
              수익계산기
            </a>
          </nav>

          {/* 우측 버튼들 */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="btn-secondary flex items-center space-x-2">
              <Heart className="w-5 h-5" />
              <span>관심상품</span>
            </button>
            <button className="btn-primary flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>로그인</span>
            </button>
          </div>

          {/* 모바일 메뉴 버튼 */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary-600 p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* 모바일 메뉴 */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
              <a href="#products" className="block px-3 py-2 text-gray-700 hover:text-primary-600 text-lg">
                상품비교
              </a>
              <a href="#recommendation" className="block px-3 py-2 text-gray-700 hover:text-primary-600 text-lg">
                맞춤추천
              </a>
              <a href="#news" className="block px-3 py-2 text-gray-700 hover:text-primary-600 text-lg">
                금융뉴스
              </a>
              <a href="#calculator" className="block px-3 py-2 text-gray-700 hover:text-primary-600 text-lg">
                수익계산기
              </a>
              <div className="pt-4 space-y-2">
                <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <Heart className="w-5 h-5" />
                  <span>관심상품</span>
                </button>
                <button className="w-full btn-primary flex items-center justify-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>로그인</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
} 
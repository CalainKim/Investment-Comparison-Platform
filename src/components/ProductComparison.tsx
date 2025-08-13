'use client'

import { useState, useMemo } from 'react'
import { sampleProducts } from '@/data/sampleProducts'
import { FinancialProduct, FilterOptions } from '@/types'
import { Filter, SortAsc, SortDesc, Eye, Heart, ExternalLink } from 'lucide-react'

export default function ProductComparison() {
  const [products] = useState<FinancialProduct[]>(sampleProducts)
  const [filters, setFilters] = useState<FilterOptions>({
    productType: [],
    institution: [],
    minInterestRate: 0,
    maxPeriod: 120,
    riskLevel: [],
    minAmount: 0
  })
  const [sortBy, setSortBy] = useState<'interestRate' | 'period' | 'minAmount'>('interestRate')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  // 필터링된 상품들
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (filters.productType.length > 0 && !filters.productType.includes(product.type)) return false
      if (filters.institution.length > 0 && !filters.institution.includes(product.institution)) return false
      if (product.interestRate < filters.minInterestRate) return false
      if (product.period > filters.maxPeriod) return false
      if (filters.riskLevel.length > 0 && !filters.riskLevel.includes(product.riskLevel)) return false
      if (product.minAmount < filters.minAmount) return false
      return true
    })
  }, [products, filters])

  // 정렬된 상품들
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      const aValue = a[sortBy]
      const bValue = b[sortBy]
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })
  }, [filteredProducts, sortBy, sortOrder])

  // 고유한 상품 타입과 기관들
  const productTypes = [...new Set(products.map(p => p.type))]
  const institutions = [...new Set(products.map(p => p.institution))]
  const riskLevels = ['매우낮음', '낮음', '보통', '높음']

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const toggleSort = (field: 'interestRate' | 'period' | 'minAmount') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortOrder('desc')
    }
  }

  return (
    <section id="products" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            금융 상품 비교
          </h2>
          <p className="text-xl text-gray-600">
            다양한 금융기관의 상품을 한눈에 비교하고 최적의 선택을 하세요
          </p>
        </div>

        {/* 필터 섹션 */}
        <div className="card mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-gray-500" />
            <h3 className="text-xl font-semibold text-gray-900">필터 옵션</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 상품 타입 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">상품 타입</label>
              <div className="space-y-2">
                {productTypes.map(type => (
                  <label key={type} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.productType.includes(type)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleFilterChange('productType', [...filters.productType, type])
                        } else {
                          handleFilterChange('productType', filters.productType.filter(t => t !== type))
                        }
                      }}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="ml-2 text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 금리 범위 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">최소 금리 (%)</label>
              <input
                type="number"
                value={filters.minInterestRate}
                onChange={(e) => handleFilterChange('minInterestRate', parseFloat(e.target.value) || 0)}
                className="input-field"
                step="0.1"
                min="0"
                max="10"
              />
            </div>

            {/* 기간 범위 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">최대 기간 (개월)</label>
              <input
                type="number"
                value={filters.maxPeriod}
                onChange={(e) => handleFilterChange('maxPeriod', parseInt(e.target.value) || 120)}
                className="input-field"
                min="1"
                max="120"
              />
            </div>
          </div>
        </div>

        {/* 정렬 옵션 */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-lg text-gray-700">
            총 <span className="font-semibold text-primary-600">{sortedProducts.length}</span>개 상품
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => toggleSort('interestRate')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                sortBy === 'interestRate' 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              금리순 {sortBy === 'interestRate' && (sortOrder === 'asc' ? <SortAsc className="inline w-4 h-4" /> : <SortDesc className="inline w-4 h-4" />)}
            </button>
            <button
              onClick={() => toggleSort('period')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                sortBy === 'period' 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              기간순 {sortBy === 'period' && (sortOrder === 'asc' ? <SortAsc className="inline w-4 h-4" /> : <SortDesc className="inline w-4 h-4" />)}
            </button>
          </div>
        </div>

        {/* 상품 목록 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sortedProducts.map((product) => (
            <div key={product.id} className="card hover:shadow-lg transition-shadow duration-200">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600">{product.institution}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-600">{product.interestRate}%</div>
                  <div className="text-sm text-gray-500">연 이율</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="text-sm text-gray-500">가입기간</span>
                  <div className="font-medium">{product.period}개월</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">최소금액</span>
                  <div className="font-medium">{product.minAmount.toLocaleString()}원</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">위험도</span>
                  <div className="font-medium">{product.riskLevel}</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">상품타입</span>
                  <div className="font-medium">{product.type}</div>
                </div>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {product.features.map((feature, index) => (
                  <span key={index} className="px-2 py-1 bg-primary-50 text-primary-700 text-sm rounded-full">
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex space-x-2">
                <button className="btn-secondary flex-1 flex items-center justify-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>상세보기</span>
                </button>
                <button className="btn-secondary flex items-center justify-center px-3">
                  <Heart className="w-4 h-4" />
                </button>
                <a
                  href={product.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center justify-center space-x-2 px-3"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>가입</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
} 
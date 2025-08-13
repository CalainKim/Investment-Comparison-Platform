'use client'

import { Calculator, TrendingUp, Shield, Users, BarChart3, Zap } from 'lucide-react'

const features = [
  {
    icon: Calculator,
    title: '수익률 계산기',
    description: '투자 금액과 기간을 입력하면 예상 수익을 정확하게 계산해드립니다.',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: TrendingUp,
    title: '실시간 금리 비교',
    description: '여러 금융기관의 최신 금리를 실시간으로 비교하여 최적의 상품을 찾을 수 있습니다.',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: Shield,
    title: '위험도 평가',
    description: '각 상품의 위험도를 체계적으로 평가하여 안전한 투자를 도와드립니다.',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    icon: Users,
    title: '맞춤 추천',
    description: '나이, 투자 성향, 목표를 고려한 개인 맞춤형 상품을 추천해드립니다.',
    color: 'bg-orange-100 text-orange-600'
  },
  {
    icon: BarChart3,
    title: '물가 대비 분석',
    description: '물가상승률을 고려한 실질 수익률을 계산하여 더 현실적인 투자 판단을 도와드립니다.',
    color: 'bg-red-100 text-red-600'
  },
  {
    icon: Zap,
    title: '빠른 가입 안내',
    description: '상품 선택 후 필요한 서류와 가입 절차를 단계별로 안내해드립니다.',
    color: 'bg-yellow-100 text-yellow-600'
  }
]

export default function Features() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            핵심 기능
          </h2>
          <p className="text-xl text-gray-600">
            40~50대 투자자들이 안전하고 편리하게 투자할 수 있도록 설계된 기능들입니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-200">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${feature.color}`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* 추가 정보 섹션 */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              왜 투자비교 플랫폼을 선택해야 할까요?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">100+</div>
                <div className="text-gray-600">금융기관 상품</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">실시간</div>
                <div className="text-gray-600">금리 업데이트</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">무료</div>
                <div className="text-gray-600">서비스 이용</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 
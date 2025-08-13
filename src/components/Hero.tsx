'use client'

import { ArrowRight, Shield, TrendingUp, Calculator } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* 배경 이미지 */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/city-plane-background.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* 어두운 오버레이로 텍스트 가독성 향상 */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      
      {/* 콘텐츠 */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            40~50대를 위한
            <br />
            <span className="text-primary-200">안전한 투자 비교</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-3xl mx-auto drop-shadow-md">
            여러 금융기관의 예금·적금·채권·보험 상품을 한 화면에서 비교하고, 
            원금 보장과 안정성을 강조하여 쉽게 선택할 수 있도록 도와드립니다.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="btn-primary text-xl px-8 py-4 flex items-center justify-center space-x-2 shadow-lg">
              <span>상품 비교하기</span>
              <ArrowRight className="w-6 h-6" />
            </button>
            <button className="btn-secondary text-xl px-8 py-4 shadow-lg">
              맞춤 추천받기
            </button>
          </div>

          {/* 주요 특징 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-md">원금 보장</h3>
              <p className="text-gray-100 drop-shadow-sm">안전한 상품만 엄선하여 제공</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <TrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-md">실시간 비교</h3>
              <p className="text-gray-100 drop-shadow-sm">최신 금리와 조건을 실시간으로 비교</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Calculator className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-md">수익 계산</h3>
              <p className="text-gray-100 drop-shadow-sm">세후 수익률과 물가 대비 실질 수익 계산</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 
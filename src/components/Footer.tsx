'use client'

import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 회사 정보 */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-primary-400 mb-4">투자비교</h3>
            <p className="text-gray-300 mb-4 max-w-md">
              40~50대를 위한 안전한 투자 비교 플랫폼입니다. 
              원금 보장과 안정성을 강조하여 신뢰할 수 있는 투자 정보를 제공합니다.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* 빠른 링크 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">빠른 링크</h4>
            <ul className="space-y-2">
              <li><a href="#products" className="text-gray-300 hover:text-primary-400 transition-colors">상품 비교</a></li>
              <li><a href="#recommendation" className="text-gray-300 hover:text-primary-400 transition-colors">맞춤 추천</a></li>
              <li><a href="#calculator" className="text-gray-300 hover:text-primary-400 transition-colors">수익 계산기</a></li>
              <li><a href="#news" className="text-gray-300 hover:text-primary-400 transition-colors">금융 뉴스</a></li>
            </ul>
          </div>

          {/* 연락처 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">연락처</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary-400" />
                <span className="text-gray-300">info@투자비교.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary-400" />
                <span className="text-gray-300">1588-1234</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary-400" />
                <span className="text-gray-300">서울시 강남구</span>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 구분선 */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © 2024 투자비교. 모든 권리 보유.
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                개인정보처리방침
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                이용약관
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                고객센터
              </a>
            </div>
          </div>
        </div>

        {/* 투자 경고문 */}
        <div className="mt-8 p-4 bg-gray-800 rounded-lg">
          <p className="text-sm text-gray-400 text-center">
            ⚠️ 투자 시 주의사항: 투자는 원금 손실의 위험이 있습니다. 
            투자 결정 전 충분한 검토와 전문가 상담을 권장합니다. 
            본 플랫폼은 투자 판단의 참고 자료만 제공하며, 
            투자 손실에 대한 책임을 지지 않습니다.
          </p>
        </div>
      </div>
    </footer>
  )
} 
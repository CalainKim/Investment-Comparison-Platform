// 금융 상품 타입
export interface FinancialProduct {
  id: string
  name: string
  institution: string
  type: '예금' | '적금' | '채권' | '보험'
  interestRate: number
  period: number // 개월 단위
  minAmount: number
  maxAmount: number
  riskLevel: '매우낮음' | '낮음' | '보통' | '높음'
  features: string[]
  description: string
  applicationUrl: string
  documents: string[]
  updatedAt: string
}

// 사용자 정보 타입
export interface User {
  id: string
  name: string
  age: number
  investmentAmount: number
  investmentPeriod: number
  riskTolerance: '보수적' | '안정적' | '적극적'
  favorites: string[] // 상품 ID 배열
}

// 필터 옵션 타입
export interface FilterOptions {
  productType: string[]
  institution: string[]
  minInterestRate: number
  maxPeriod: number
  riskLevel: string[]
  minAmount: number
}

// 추천 결과 타입
export interface RecommendationResult {
  products: FinancialProduct[]
  reason: string
  expectedReturn: number
  riskAssessment: string
} 
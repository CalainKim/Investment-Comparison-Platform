const express = require('express');
const router = express.Router();

// 임시 상품 데이터 (실제로는 DB에서 조회)
const sampleProducts = [
  {
    id: '1',
    name: 'KB국민은행 정기예금',
    institution: 'KB국민은행',
    type: '예금',
    interestRate: 3.85,
    period: 12,
    minAmount: 1000000,
    maxAmount: 100000000,
    riskLevel: '매우낮음',
    features: ['원금보장', '정기이자지급', '온라인가입가능'],
    description: '안전하고 안정적인 정기예금 상품으로 원금보장과 함께 정기적인 이자를 받을 수 있습니다.',
    applicationUrl: 'https://www.kbstar.com',
    documents: ['신분증', '본인명의 통장'],
    updatedAt: '2024-01-15'
  }
];

// 모든 상품 조회
router.get('/', (req, res) => {
  res.json({
    success: true,
    products: sampleProducts,
    count: sampleProducts.length
  });
});

// 상품 상세 조회
router.get('/:id', (req, res) => {
  const product = sampleProducts.find(p => p.id === req.params.id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      error: '상품을 찾을 수 없습니다.'
    });
  }

  res.json({
    success: true,
    product
  });
});

// 상품 검색
router.get('/search', (req, res) => {
  const { type, institution, minRate, maxPeriod } = req.query;
  
  let filteredProducts = [...sampleProducts];

  if (type) {
    filteredProducts = filteredProducts.filter(p => p.type === type);
  }
  
  if (institution) {
    filteredProducts = filteredProducts.filter(p => p.institution === institution);
  }
  
  if (minRate) {
    filteredProducts = filteredProducts.filter(p => p.interestRate >= parseFloat(minRate));
  }
  
  if (maxPeriod) {
    filteredProducts = filteredProducts.filter(p => p.period <= parseInt(maxPeriod));
  }

  res.json({
    success: true,
    products: filteredProducts,
    count: filteredProducts.length,
    filters: { type, institution, minRate, maxPeriod }
  });
});

module.exports = router; 
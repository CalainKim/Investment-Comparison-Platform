const express = require('express');
const router = express.Router();

// 맞춤 추천 알고리즘 (간단한 규칙 기반)
function generateRecommendations(userProfile) {
  const { age, investmentAmount, investmentPeriod, riskTolerance } = userProfile;
  
  let recommendations = [];
  
  // 나이 기반 추천
  if (age >= 40 && age <= 50) {
    if (riskTolerance === '보수적') {
      recommendations.push({
        type: '예금',
        reason: '40~50대 보수적 투자자에게 적합한 안전한 예금 상품',
        priority: 'high'
      });
    } else if (riskTolerance === '안정적') {
      recommendations.push({
        type: '적금',
        reason: '안정적이면서도 수익을 추구하는 40~50대 투자자에게 적합',
        priority: 'medium'
      });
    }
  }
  
  // 투자 금액 기반 추천
  if (investmentAmount >= 10000000) { // 1000만원 이상
    recommendations.push({
      type: '채권',
      reason: '대금 투자자에게 적합한 안전한 채권 상품',
      priority: 'medium'
    });
  }
  
  // 투자 기간 기반 추천
  if (investmentPeriod >= 60) { // 5년 이상
    recommendations.push({
      type: '보험',
      reason: '장기 투자자에게 적합한 연금보험 상품',
      priority: 'low'
    });
  }
  
  return recommendations;
}

// 맞춤 추천 생성
router.post('/', (req, res) => {
  try {
    const { age, investmentAmount, investmentPeriod, riskTolerance } = req.body;
    
    // 입력값 검증
    if (!age || !investmentAmount || !investmentPeriod || !riskTolerance) {
      return res.status(400).json({
        success: false,
        error: '필수 정보가 누락되었습니다.',
        required: ['age', 'investmentAmount', 'investmentPeriod', 'riskTolerance']
      });
    }
    
    const userProfile = {
      age: parseInt(age),
      investmentAmount: parseInt(investmentAmount),
      investmentPeriod: parseInt(investmentPeriod),
      riskTolerance
    };
    
    const recommendations = generateRecommendations(userProfile);
    
    res.json({
      success: true,
      userProfile,
      recommendations,
      count: recommendations.length,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '추천 생성 중 오류가 발생했습니다.',
      message: error.message
    });
  }
});

// 추천 히스토리 (실제 구현에서는 DB에서 조회)
router.get('/history', (req, res) => {
  res.json({
    success: true,
    history: [
      {
        id: 1,
        date: new Date().toISOString(),
        userProfile: {
          age: 45,
          investmentAmount: 50000000,
          investmentPeriod: 36,
          riskTolerance: '안정적'
        },
        recommendations: ['적금', '예금'],
        status: 'completed'
      }
    ]
  });
});

module.exports = router; 
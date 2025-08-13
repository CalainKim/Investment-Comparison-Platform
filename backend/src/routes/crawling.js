const express = require('express');
const router = express.Router();
const crawlingService = require('../services/crawlingService');

// 크롤링 상태 확인
router.get('/status', (req, res) => {
  res.json({
    status: 'running',
    message: '크롤링 서비스가 정상적으로 실행 중입니다.',
    timestamp: new Date().toISOString()
  });
});

// 수동 크롤링 실행
router.post('/start', async (req, res) => {
  try {
    console.log('🔄 수동 크롤링을 시작합니다...');
    
    const results = await crawlingService.crawlAllInstitutions();
    
    res.json({
      success: true,
      message: '크롤링이 성공적으로 완료되었습니다.',
      results: {
        totalProducts: results.total,
        duration: results.duration,
        institutions: {
          kbStar: results.kbStar.length,
          shinhan: results.shinhan.length,
          publicData: results.publicData.length
        }
      },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ 크롤링 실행 오류:', error);
    res.status(500).json({
      success: false,
      error: '크롤링 실행 중 오류가 발생했습니다.',
      message: error.message
    });
  }
});

// 특정 기관 크롤링
router.post('/institution/:name', async (req, res) => {
  try {
    const { name } = req.params;
    let results = [];

    switch (name.toLowerCase()) {
      case 'kbstar':
      case 'kb':
        results = await crawlingService.crawlKBStar();
        break;
      case 'shinhan':
        results = await crawlingService.crawlShinhan();
        break;
      case 'public':
        results = await crawlingService.crawlPublicData();
        break;
      default:
        return res.status(400).json({
          success: false,
          error: '지원하지 않는 기관명입니다.',
          supported: ['kbstar', 'shinhan', 'public']
        });
    }

    res.json({
      success: true,
      institution: name,
      products: results,
      count: results.length,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error(`❌ ${req.params.name} 크롤링 오류:`, error);
    res.status(500).json({
      success: false,
      error: `${req.params.name} 크롤링 중 오류가 발생했습니다.`,
      message: error.message
    });
  }
});

// 크롤링 히스토리 (실제 구현에서는 DB에서 조회)
router.get('/history', (req, res) => {
  res.json({
    success: true,
    history: [
      {
        id: 1,
        date: new Date().toISOString(),
        institution: 'KB국민은행',
        productsCount: 5,
        status: 'success',
        duration: 15000
      },
      {
        id: 2,
        date: new Date(Date.now() - 86400000).toISOString(), // 1일 전
        institution: '신한은행',
        productsCount: 3,
        status: 'success',
        duration: 12000
      }
    ]
  });
});

// 크롤링 설정 업데이트
router.put('/config', (req, res) => {
  try {
    const { headless, timeout, interval } = req.body;
    
    // 실제 구현에서는 설정을 DB나 환경변수에 저장
    console.log('⚙️ 크롤링 설정이 업데이트되었습니다:', { headless, timeout, interval });
    
    res.json({
      success: true,
      message: '크롤링 설정이 업데이트되었습니다.',
      config: { headless, timeout, interval },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: '설정 업데이트 중 오류가 발생했습니다.',
      message: error.message
    });
  }
});

module.exports = router; 
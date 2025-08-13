const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// 미들웨어
app.use(helmet()); // 보안 헤더
app.use(cors()); // CORS 설정
app.use(morgan('combined')); // 로깅
app.use(express.json()); // JSON 파싱
app.use(express.urlencoded({ extended: true }));

// 라우트
app.use('/api/products', require('./routes/products'));
app.use('/api/crawling', require('./routes/crawling'));
app.use('/api/recommendations', require('./routes/recommendations'));

// 기본 라우트
app.get('/', (req, res) => {
  res.json({
    message: '저위험 투자 비교 플랫폼 API 서버',
    version: '1.0.0',
    status: 'running'
  });
});

// 에러 핸들링
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: '서버 내부 오류가 발생했습니다.',
    message: err.message
  });
});

// 404 핸들링
app.use('*', (req, res) => {
  res.status(404).json({
    error: '요청한 리소스를 찾을 수 없습니다.'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 서버가 포트 ${PORT}에서 실행 중입니다.`);
  console.log(`📊 API 문서: http://localhost:${PORT}`);
});

module.exports = app; 
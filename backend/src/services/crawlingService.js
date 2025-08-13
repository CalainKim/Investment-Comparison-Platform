const puppeteer = require('puppeteer');
const cheerio = require('cheerio');
const axios = require('axios');

class CrawlingService {
  constructor() {
    this.browser = null;
    this.config = {
      headless: process.env.PUPPETEER_HEADLESS === 'true',
      timeout: parseInt(process.env.PUPPETEER_TIMEOUT) || 30000
    };
  }

  // 브라우저 초기화
  async initBrowser() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: this.config.headless,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--no-first-run',
          '--no-zygote',
          '--disable-gpu'
        ]
      });
    }
    return this.browser;
  }

  // KB국민은행 정기예금 크롤링
  async crawlKBStar() {
    try {
      const browser = await this.initBrowser();
      const page = await browser.newPage();
      
      // 사용자 에이전트 설정
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
      
      // KB국민은행 정기예금 페이지로 이동
      await page.goto('https://obank.kbstar.com/quics?page=C016613&cc=b061496:b061496#CP', {
        waitUntil: 'networkidle2',
        timeout: this.config.timeout
      });

      // 페이지 로딩 대기
      await page.waitForSelector('.deposit-list', { timeout: 10000 });

      // 데이터 추출
      const products = await page.evaluate(() => {
        const productElements = document.querySelectorAll('.deposit-item');
        return Array.from(productElements).map(item => {
          const name = item.querySelector('.product-name')?.textContent?.trim() || '';
          const rate = item.querySelector('.interest-rate')?.textContent?.trim() || '';
          const period = item.querySelector('.period')?.textContent?.trim() || '';
          const minAmount = item.querySelector('.min-amount')?.textContent?.trim() || '';
          
          return {
            name,
            interestRate: parseFloat(rate.replace('%', '')) || 0,
            period: parseInt(period.replace(/[^0-9]/g, '')) || 0,
            minAmount: parseInt(minAmount.replace(/[^0-9]/g, '')) || 0,
            institution: 'KB국민은행',
            type: '예금',
            riskLevel: '매우낮음',
            features: ['원금보장', '정기이자지급'],
            description: `${name} - 안전하고 안정적인 정기예금 상품`,
            applicationUrl: 'https://www.kbstar.com',
            documents: ['신분증', '본인명의 통장'],
            updatedAt: new Date().toISOString().split('T')[0]
          };
        });
      });

      await page.close();
      return products;

    } catch (error) {
      console.error('KB국민은행 크롤링 오류:', error);
      return [];
    }
  }

  // 신한은행 적금 크롤링
  async crawlShinhan() {
    try {
      const browser = await this.initBrowser();
      const page = await browser.newPage();
      
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
      
      // 신한은행 적금 페이지로 이동
      await page.goto('https://www.shinhan.com/retail/deposit/savings', {
        waitUntil: 'networkidle2',
        timeout: this.config.timeout
      });

      await page.waitForSelector('.savings-list', { timeout: 10000 });

      const products = await page.evaluate(() => {
        const productElements = document.querySelectorAll('.savings-item');
        return Array.from(productElements).map(item => {
          const name = item.querySelector('.product-name')?.textContent?.trim() || '';
          const rate = item.querySelector('.interest-rate')?.textContent?.trim() || '';
          const period = item.querySelector('.period')?.textContent?.trim() || '';
          
          return {
            name,
            interestRate: parseFloat(rate.replace('%', '')) || 0,
            period: parseInt(period.replace(/[^0-9]/g, '')) || 0,
            minAmount: 100000,
            institution: '신한은행',
            type: '적금',
            riskLevel: '매우낮음',
            features: ['원금보장', '자유입금'],
            description: `${name} - 자유롭게 입금할 수 있는 적금 상품`,
            applicationUrl: 'https://www.shinhan.com',
            documents: ['신분증', '본인명의 통장'],
            updatedAt: new Date().toISOString().split('T')[0]
          };
        });
      });

      await page.close();
      return products;

    } catch (error) {
      console.error('신한은행 크롤링 오류:', error);
      return [];
    }
  }

  // 공공데이터포털 API를 통한 금리 정보 수집
  async crawlPublicData() {
    try {
      // 실제 구현에서는 공공데이터포털 API 키가 필요합니다
      const response = await axios.get('https://api.example.com/interest-rates', {
        timeout: 10000
      });
      
      return response.data.map(item => ({
        name: item.productName,
        interestRate: item.interestRate,
        period: item.period,
        minAmount: item.minAmount,
        institution: item.institution,
        type: item.productType,
        riskLevel: '매우낮음',
        features: ['원금보장'],
        description: `${item.productName} - 공공데이터를 통한 금리 정보`,
        applicationUrl: item.applicationUrl,
        documents: ['신분증'],
        updatedAt: new Date().toISOString().split('T')[0]
      }));

    } catch (error) {
      console.error('공공데이터 크롤링 오류:', error);
      return [];
    }
  }

  // 전체 크롤링 실행
  async crawlAllInstitutions() {
    console.log('🏦 금융기관 크롤링을 시작합니다...');
    
    const startTime = Date.now();
    const results = {
      kbStar: [],
      shinhan: [],
      publicData: [],
      total: 0,
      duration: 0
    };

    try {
      // 병렬로 여러 기관 크롤링
      const [kbResults, shinhanResults, publicResults] = await Promise.allSettled([
        this.crawlKBStar(),
        this.crawlShinhan(),
        this.crawlPublicData()
      ]);

      results.kbStar = kbResults.status === 'fulfilled' ? kbResults.value : [];
      results.shinhan = shinhanResults.status === 'fulfilled' ? shinhanResults.value : [];
      results.publicData = publicResults.status === 'fulfilled' ? publicResults.value : [];

      results.total = results.kbStar.length + results.shinhan.length + results.publicData.length;
      results.duration = Date.now() - startTime;

      console.log(`✅ 크롤링 완료: 총 ${results.total}개 상품, 소요시간: ${results.duration}ms`);

    } catch (error) {
      console.error('❌ 전체 크롤링 오류:', error);
    }

    return results;
  }

  // 브라우저 종료
  async closeBrowser() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
}

module.exports = new CrawlingService(); 
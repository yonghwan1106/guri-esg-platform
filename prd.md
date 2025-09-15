# 구리상생 블록체인 ESG 플랫폼 PRD
## Product Requirements Document v1.0

---

## 📋 제품 개요

### 🎯 비전 & 미션
**비전**: 농산물 유통의 완전한 투명성을 통한 지역상생 생태계 구축  
**미션**: 블록체인 기술로 농민-소비자 간 신뢰 관계를 강화하고 지속가능한 농업 생태계 조성

### 🏆 핵심 목표
- 구리농수산물공사 혁신 아이디어 공모전 **금상(100만원) 수상**
- 농산물 유통 투명성 95% 이상 확보
- 지역상생토큰을 통한 참여형 경제 모델 구현
- ESG 경영 우수사례로 정부 벤치마킹 모델 제시

---

## 👥 사용자 페르소나

### 1차 타겟: 공모전 심사위원
- **연령**: 40-60대 공공기관 임직원, 전문가
- **니즈**: 혁신성, 실현가능성, 사회적 가치가 명확한 솔루션
- **기대**: 직관적 이해, 임팩트 있는 시각화, 구체적 ROI

### 2차 타겟: 실제 이용자
- **농민**: 투명한 수익 배분, 판로 확보
- **소비자**: 안전한 먹거리, 원산지 확인
- **유통업체**: 효율적 거래, 신뢰도 향상

---

## 🎨 최신 디자인 시스템

### 컬러 팔레트
```css
/* Primary Colors */
--emerald-500: #10b981    /* 신선한 농업 */
--blue-600: #2563eb      /* 신뢰성, 블록체인 */
--purple-600: #9333ea    /* 혁신, 토큰 */

/* Gradients */
--hero-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%)
--card-gradient: linear-gradient(145deg, #f0f9ff 0%, #e0e7ff 100%)
--token-gradient: linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)
```

### 디자인 원칙
- **Glassmorphism**: 반투명 카드, backdrop-blur 효과
- **Neumorphism**: 부드러운 그림자, 3D 버튼
- **Dynamic Islands**: 애니메이션 상태 표시
- **Micro-interactions**: 호버, 클릭 시 부드러운 전환
- **Data Visualization**: Chart.js + 커스텀 애니메이션

---

## 🚀 핵심 기능 요구사항

### 1. 랜딩 페이지 (Hero Section)
**목적**: 3초 내 컨셉 이해, 강력한 첫인상

```typescript
interface HeroFeatures {
  title: "농산물 유통의 혁신, 투명성의 시작"
  subtitle: "블록체인으로 연결하는 농민과 소비자의 신뢰"
  cta: ["플랫폼 체험하기", "ESG 성과 보기"]
  animation: "3D 농장 시뮬레이션" // Three.js
  counters: {
    transparencyRate: "95%" // 실시간 카운트업
    farmersJoined: "1,247명"
    carbonReduced: "30%"
  }
}
```

### 2. 농산물 이력추적 시스템
**목적**: 블록체인 투명성 시각화

```typescript
interface TrackingSystem {
  qrScanner: {
    camera: boolean
    mockData: ProductJourney[]
  }
  visualization: {
    timeline: "농장 → 공사 → 유통 → 소비자"
    priceBreakdown: PriceDistribution
    qualityMetrics: QualityData
  }
  realTimeData: {
    temperature: number
    humidity: number
    location: Coordinates
  }
}

interface ProductJourney {
  stage: "farm" | "processing" | "wholesale" | "retail"
  timestamp: Date
  location: string
  price: number
  quality: QualityMetrics
  blockchain_hash: string // 시뮬레이션
}
```

### 3. 지역상생토큰(GST) 시스템
**목적**: 게임화된 참여 생태계

```typescript
interface TokenSystem {
  wallet: {
    balance: number
    level: "Bronze" | "Silver" | "Gold"
    earnHistory: TokenTransaction[]
  }
  earnMethods: {
    purchase: "지역농산물 구매 시 5% 적립"
    eco: "친환경 활동 참여 시 보너스"
    social: "커뮤니티 활동 시 추가 토큰"
  }
  gamification: {
    achievements: Achievement[]
    leaderboard: UserRanking[]
    challenges: Challenge[]
  }
}
```

### 4. ESG 성과 대시보드
**목적**: 정량적 사회적 가치 입증

```typescript
interface ESGDashboard {
  environmental: {
    carbonFootprint: number // kg CO2
    waterUsage: number // 리터
    organicRatio: number // %
    wasteReduction: number // %
  }
  social: {
    farmerIncomeIncrease: number // %
    jobsCreated: number
    communityPrograms: number
    genderDiversity: number // %
  }
  governance: {
    transparency: number // %
    stakeholderParticipation: number // %
    complianceRate: number // %
  }
  realTimeKPI: KPIWidget[]
}
```

### 5. AI 챗봇 (Claude Sonnet 4.0)
**목적**: 사용자 가이드 및 데이터 분석

```typescript
interface AIChatbot {
  features: {
    userGuide: "플랫폼 사용법 안내"
    dataAnalysis: "ESG 데이터 해석 및 인사이트"
    recommendation: "맞춤형 농산물 추천"
    support: "24시간 고객지원"
  }
  integration: {
    api: "Claude Sonnet 4.0"
    context: "플랫폼 데이터 + 사용자 히스토리"
    response: "실시간 개인화 답변"
  }
}
```

---

## 🏗 기술 아키텍처

### Frontend Stack
```json
{
  "framework": "Next.js 14",
  "styling": "Tailwind CSS + Framer Motion",
  "3d": "Three.js + React Three Fiber",
  "charts": "Chart.js + D3.js",
  "animations": "Lottie + GSAP",
  "ui": "Radix UI + Lucide Icons"
}
```

### Backend & Database
```json
{
  "runtime": "Node.js API Routes",
  "database": "SQLite (local) + Prisma ORM",
  "ai": "Claude Sonnet 4.0 API",
  "mock_blockchain": "Web3.js simulation",
  "file_storage": "로컬 파일시스템"
}
```

### Deployment
```json
{
  "platform": "Vercel",
  "domain": "guri-esg.vercel.app",
  "env": "환경변수 관리",
  "analytics": "Vercel Analytics"
}
```

---

## 🎪 UI/UX 컴포넌트 상세

### 1. 헤더 네비게이션
```typescript
interface Header {
  logo: "구리상생 ESG" // 애니메이션 로고
  navigation: ["플랫폼", "토큰", "ESG", "문의"]
  actions: ["체험하기", "다크모드"]
  style: "glassmorphism fixed header"
}
```

### 2. 인터랙티브 차트
```typescript
interface Charts {
  priceTransparency: "도넛차트 - 수익배분 시각화"
  carbonReduction: "라인차트 - 시간별 탄소감소"
  tokenEarnings: "바차트 - 월별 토큰 적립"
  eslKpis: "레이더차트 - ESG 지표"
}
```

### 3. 3D 요소
```typescript
interface ThreeDElements {
  heroScene: "농장 + 블록체인 시각화"
  tokenVisualization: "3D 코인 애니메이션"
  dataFlow: "파티클 시스템으로 데이터 흐름"
}
```

---

## 📊 페이지 구조

### 1. 홈페이지 (/)
- **Hero Section**: 3D 농장 + 핵심 메시지
- **문제점 제시**: 현재 농산물 유통 문제
- **솔루션 소개**: 3단계 혁신 방안
- **성과 지표**: 실시간 KPI 카운터
- **CTA**: 플랫폼 체험 버튼

### 2. 플랫폼 체험 (/platform)
- **QR 스캐너**: 농산물 이력 조회
- **투명성 대시보드**: 실시간 가격/품질 정보
- **블록체인 시뮬레이션**: 거래 기록 시각화

### 3. 토큰 시스템 (/token)
- **개인 지갑**: GST 잔액 및 레벨
- **적립 방법**: 게임화된 미션
- **사용처**: 지역상권 연계 혜택
- **리더보드**: 커뮤니티 랭킹

### 4. ESG 성과 (/esg)
- **환경 지표**: 탄소발자국, 폐기물 감소
- **사회 지표**: 농민 소득, 일자리 창출
- **거버넌스**: 투명성, 참여도
- **UN SDGs**: 17개 목표 달성도

### 5. AI 챗봇 (/chat)
- **Claude 기반**: 실시간 상담
- **데이터 분석**: ESG 인사이트 제공
- **맞춤 추천**: 개인화 농산물 추천

---

## 🛡 보안 & 성능

### 보안 요구사항
```typescript
interface Security {
  authentication: "JWT 토큰 기반"
  dataEncryption: "AES-256 암호화"
  apiRateLimit: "1000 requests/hour per IP"
  inputValidation: "Zod 스키마 검증"
}
```

### 성능 최적화
```typescript
interface Performance {
  loadTime: "< 2초 First Contentful Paint"
  bundleSize: "< 500KB gzipped"
  imageOptimization: "Next.js Image 컴포넌트"
  caching: "ISR + SWR 캐싱 전략"
}
```

---

## 📈 개발 일정

### Sprint 1 (1주차): 기반 구축
- [x] Next.js 14 프로젝트 셋업
- [x] 디자인 시스템 구축
- [x] 랜딩 페이지 개발
- [x] 기본 컴포넌트 라이브러리

### Sprint 2 (2주차): 핵심 기능
- [ ] 농산물 이력추적 시스템
- [ ] 블록체인 시뮬레이션
- [ ] 투명성 대시보드
- [ ] QR 코드 스캐너

### Sprint 3 (3주차): 토큰 & ESG
- [ ] GST 토큰 시스템
- [ ] 게임화 요소 구현
- [ ] ESG 성과 대시보드
- [ ] Claude AI 챗봇 연동

### Sprint 4 (4주차): 마무리
- [ ] 성능 최적화
- [ ] 테스트 & 버그 수정
- [ ] Vercel 배포
- [ ] 데모 시나리오 완성

---

## 🎯 성공 지표 (KPI)

### 공모전 평가 기준
```typescript
interface JudgingCriteria {
  innovation: "블록체인 + ESG 융합의 참신성"
  feasibility: "기술적 구현 가능성 입증"
  impact: "사회적 가치 창출 효과"
  presentation: "직관적 이해와 시각적 임팩트"
}
```

### 기술적 KPI
```typescript
interface TechnicalKPI {
  userExperience: "< 2초 페이지 로딩"
  mobileOptimization: "100% 반응형 디자인"
  accessibility: "WCAG 2.1 AA 준수"
  browserSupport: "Chrome, Safari, Firefox 호환"
}
```

---

## 💰 예산 및 리소스

### 개발 비용 (무료 툴 활용)
- **호스팅**: Vercel 무료 플랜
- **데이터베이스**: SQLite 로컬 저장
- **AI API**: Claude Sonnet 4.0 (사용량 기반)
- **도메인**: .vercel.app 무료 서브도메인

### 예상 Claude API 비용
```typescript
interface APICost {
  estimatedTokens: "50,000 tokens/month"
  pricePerToken: "$0.000015"
  monthlyBudget: "~$0.75"
  totalBudget: "< $5 (공모전 기간)"
}
```

---

## 🎪 마케팅 & 데모 전략

### 공모전 제출 패키지
1. **라이브 데모 사이트**: guri-esg.vercel.app
2. **시나리오 영상**: 3분 제품 시연
3. **제안서**: 기술적 상세 설명
4. **비즈니스 모델**: 수익성 및 확장성

### 심사위원 어필 포인트
- **즉시 체험 가능**: QR코드로 바로 접속
- **시각적 임팩트**: 3D 애니메이션 + 실시간 데이터
- **구체적 ROI**: 정량화된 예산절감 효과
- **혁신성**: 국내 최초 농업 ESG 토큰 플랫폼

---

이 PRD를 바탕으로 개발을 시작하시겠습니까? 특정 섹션에 대한 더 자세한 설명이 필요하시면 말씀해 주세요!
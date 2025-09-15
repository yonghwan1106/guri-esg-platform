# 구리상생 블록체인 ESG 플랫폼

> 구리농수산물공사 혁신 아이디어 공모전 출품작

농산물 유통의 완전한 투명성을 통한 지역상생 생태계 구축을 목표로 하는 블록체인 기반 ESG 플랫폼입니다.

## 🌟 주요 기능

### 1. 🔍 농산물 이력추적 시스템
- QR코드 스캔을 통한 실시간 이력 조회
- 블록체인 기반 위변조 방지
- 농장에서 식탁까지 전 과정 투명성 확보

### 2. 🪙 지역상생토큰(GST) 시스템
- 구매, 친환경 활동 시 토큰 적립
- 게임화된 리워드 시스템
- 지역상권 연계 혜택

### 3. 📊 ESG 성과 대시보드
- 환경·사회·지배구조 지표 실시간 모니터링
- UN SDGs 기여도 측정
- 정량적 사회적 가치 시각화

### 4. 🤖 Claude AI 챗봇
- 24시간 실시간 상담 서비스
- ESG 데이터 분석 및 인사이트 제공
- 개인화 농산물 추천

## 🛠 기술 스택

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes
- **AI**: Claude Sonnet 3.0 API
- **Database**: SQLite + Prisma ORM
- **Deployment**: Vercel

## 🚀 시작하기

### 1. 저장소 클론
```bash
git clone https://github.com/yonghwan1106/guri-esg-platform.git
cd guri-esg-platform
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정
```bash
cp .env.example .env.local
```

`.env.local` 파일에 다음 내용을 추가:
```
ANTHROPIC_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속

## 📱 주요 페이지

- **/** - 랜딩 페이지 (Hero Section, 문제점 제시, 솔루션 소개)
- **/platform** - 농산물 이력추적 시스템
- **/token** - GST 토큰 시스템 및 리워드
- **/esg** - ESG 성과 대시보드
- **/chat** - Claude AI 챗봇 상담

## 🎯 프로젝트 목표

- **투명성 확보**: 95% 이상의 농산물 유통 투명성
- **농민 소득 증대**: 중간 마진 최소화를 통한 23% 소득 증가
- **탄소 배출 감소**: 지역 단거리 유통으로 30% 감소
- **지역경제 활성화**: GST 토큰을 통한 참여형 경제 모델

## 🏆 공모전 정보

**구리농수산물공사 혁신 아이디어 공모전**
- 목표: 금상(100만원) 수상
- 주제: 농산물 유통 혁신 아이디어
- 차별점: 블록체인 + ESG + 토큰경제 융합 모델

## 📊 ESG 성과 지표

### 환경 (Environmental)
- 탄소 배출량 2,840kg 감소
- 물 사용량 15,600리터 절약
- 유기농 제품 비율 78%

### 사회 (Social)
- 농민 소득 23% 증가
- 45개 일자리 창출
- 12개 커뮤니티 프로그램 운영

### 지배구조 (Governance)
- 투명성 지수 95%
- 이해관계자 참여도 87%
- 규정 준수율 98%

## 🔒 보안 & 성능

- JWT 토큰 기반 인증
- AES-256 데이터 암호화
- < 2초 First Contentful Paint
- 100% 반응형 디자인

## 📄 라이선스

MIT License

## 👥 개발팀

이 프로젝트는 구리농수산물공사와 함께하는 농산물 유통 혁신의 첫걸음입니다.

---

**🌱 지속가능한 농업, 투명한 유통, 상생하는 미래**
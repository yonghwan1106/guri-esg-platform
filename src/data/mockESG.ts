import { ESGMetrics, KPIWidget } from '@/types'

export const mockESGMetrics: ESGMetrics = {
  environmental: {
    carbonFootprint: 2840, // kg CO2 감소
    waterUsage: 15600, // 리터 절약
    organicRatio: 78, // %
    wasteReduction: 42 // %
  },
  social: {
    farmerIncomeIncrease: 23, // %
    jobsCreated: 45,
    communityPrograms: 12,
    genderDiversity: 35 // %
  },
  governance: {
    transparency: 95, // %
    stakeholderParticipation: 87, // %
    complianceRate: 98 // %
  }
}

export const mockKPIWidgets: KPIWidget[] = [
  {
    title: '탄소 발자국 감소',
    value: 2840,
    unit: 'kg CO2',
    trend: 'up',
    percentage: 15.3
  },
  {
    title: '농민 소득 증가',
    value: 23,
    unit: '%',
    trend: 'up',
    percentage: 8.7
  },
  {
    title: '투명성 지수',
    value: 95,
    unit: '%',
    trend: 'up',
    percentage: 3.2
  },
  {
    title: '물 사용량 절약',
    value: 15600,
    unit: '리터',
    trend: 'up',
    percentage: 22.1
  },
  {
    title: '유기농 비율',
    value: 78,
    unit: '%',
    trend: 'up',
    percentage: 12.5
  },
  {
    title: '일자리 창출',
    value: 45,
    unit: '개',
    trend: 'up',
    percentage: 25.0
  }
]

export const monthlyData = {
  environmental: [
    { month: '1월', carbon: 2120, water: 12400, organic: 65, waste: 28 },
    { month: '2월', carbon: 2350, water: 13200, organic: 68, waste: 32 },
    { month: '3월', carbon: 2480, water: 14100, organic: 72, waste: 35 },
    { month: '4월', carbon: 2620, water: 14800, organic: 75, waste: 38 },
    { month: '5월', carbon: 2750, water: 15300, organic: 76, waste: 40 },
    { month: '6월', carbon: 2840, water: 15600, organic: 78, waste: 42 }
  ],
  social: [
    { month: '1월', income: 15, jobs: 28, programs: 8, diversity: 30 },
    { month: '2월', income: 17, jobs: 32, programs: 9, diversity: 31 },
    { month: '3월', income: 19, jobs: 36, programs: 10, diversity: 32 },
    { month: '4월', income: 20, jobs: 39, programs: 11, diversity: 33 },
    { month: '5월', income: 22, jobs: 42, programs: 11, diversity: 34 },
    { month: '6월', income: 23, jobs: 45, programs: 12, diversity: 35 }
  ],
  governance: [
    { month: '1월', transparency: 85, participation: 75, compliance: 92 },
    { month: '2월', transparency: 87, participation: 78, compliance: 94 },
    { month: '3월', transparency: 89, participation: 81, compliance: 95 },
    { month: '4월', transparency: 91, participation: 83, compliance: 96 },
    { month: '5월', transparency: 93, participation: 85, compliance: 97 },
    { month: '6월', transparency: 95, participation: 87, compliance: 98 }
  ]
}

export const unSDGGoals = [
  { id: 1, title: '빈곤 종식', progress: 78, icon: '🎯' },
  { id: 2, title: '기아 해소', progress: 85, icon: '🍽️' },
  { id: 3, title: '건강과 웰빙', progress: 72, icon: '💚' },
  { id: 6, title: '깨끗한 물과 위생', progress: 68, icon: '💧' },
  { id: 8, title: '양질의 일자리', progress: 81, icon: '💼' },
  { id: 9, title: '산업 혁신과 인프라', progress: 75, icon: '🏭' },
  { id: 10, title: '불평등 감소', progress: 65, icon: '⚖️' },
  { id: 11, title: '지속가능한 도시', progress: 77, icon: '🏙️' },
  { id: 12, title: '책임 있는 소비', progress: 89, icon: '♻️' },
  { id: 13, title: '기후 행동', progress: 83, icon: '🌍' },
  { id: 15, title: '육지 생태계', progress: 71, icon: '🌱' },
  { id: 17, title: '목표 달성을 위한 파트너십', progress: 86, icon: '🤝' }
]

export const impactStories = [
  {
    id: 1,
    title: '김농부님의 소득 30% 증가',
    description: '투명한 가격 정책으로 중간 마진을 줄여 농민 수익을 대폭 개선했습니다.',
    impact: '월 소득 180만원 → 234만원',
    category: 'social',
    date: '2024-03-10'
  },
  {
    id: 2,
    title: '연간 탄소 배출량 3톤 감소',
    description: '지역 단거리 유통으로 운송비와 탄소 배출량을 크게 줄였습니다.',
    impact: '연간 3,000kg CO2 절약',
    category: 'environmental',
    date: '2024-03-08'
  },
  {
    id: 3,
    title: '100% 투명한 가격 공개',
    description: '블록체인 기술로 농장에서 소비자까지 모든 가격 정보를 공개합니다.',
    impact: '95% 신뢰도 향상',
    category: 'governance',
    date: '2024-03-05'
  }
]

export const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'environmental': return '🌍'
    case 'social': return '👥'
    case 'governance': return '⚖️'
    default: return '📊'
  }
}

export const getCategoryColor = (category: string) => {
  switch (category) {
    case 'environmental': return 'bg-green-50 border-green-200 text-green-800'
    case 'social': return 'bg-blue-50 border-blue-200 text-blue-800'
    case 'governance': return 'bg-purple-50 border-purple-200 text-purple-800'
    default: return 'bg-gray-50 border-gray-200 text-gray-800'
  }
}
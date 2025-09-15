import { TokenSystem, Achievement, Challenge, UserRanking, TokenTransaction, User } from '@/types'

export const mockUser: User = {
  id: 'user-001',
  name: '김구리',
  email: 'kimguri@example.com',
  role: 'consumer',
  gstBalance: 15420,
  level: 'Gold',
  achievements: [],
  totalEarnings: 23680
}

export const mockTokenTransactions: TokenTransaction[] = [
  {
    id: 'tx-001',
    type: 'earn',
    amount: 150,
    reason: '유기농 토마토 구매',
    timestamp: new Date('2024-03-15T10:30:00')
  },
  {
    id: 'tx-002',
    type: 'earn',
    amount: 100,
    reason: '친환경 포장재 사용',
    timestamp: new Date('2024-03-14T15:20:00')
  },
  {
    id: 'tx-003',
    type: 'spend',
    amount: 500,
    reason: '지역카페 쿠폰 교환',
    timestamp: new Date('2024-03-13T12:45:00')
  },
  {
    id: 'tx-004',
    type: 'earn',
    amount: 200,
    reason: '농장 방문 체험',
    timestamp: new Date('2024-03-12T09:15:00')
  },
  {
    id: 'tx-005',
    type: 'earn',
    amount: 75,
    reason: 'SNS 리뷰 작성',
    timestamp: new Date('2024-03-11T18:30:00')
  }
]

export const mockAchievements: Achievement[] = [
  {
    id: 'ach-001',
    title: '친환경 구매왕',
    description: '유기농 제품을 10회 이상 구매하세요',
    icon: '🌱',
    unlocked: true,
    progress: 12,
    maxProgress: 10
  },
  {
    id: 'ach-002',
    title: '지역사랑러',
    description: '구리시 농산물을 20회 이상 구매하세요',
    icon: '❤️',
    unlocked: true,
    progress: 23,
    maxProgress: 20
  },
  {
    id: 'ach-003',
    title: '탄소중립 챔피언',
    description: '친환경 활동으로 1000 GST를 적립하세요',
    icon: '🏆',
    unlocked: false,
    progress: 750,
    maxProgress: 1000
  },
  {
    id: 'ach-004',
    title: '커뮤니티 리더',
    description: '다른 사용자를 10명 이상 추천하세요',
    icon: '👥',
    unlocked: false,
    progress: 6,
    maxProgress: 10
  },
  {
    id: 'ach-005',
    title: '농장 체험가',
    description: '농장 체험 프로그램에 5회 이상 참여하세요',
    icon: '🚜',
    unlocked: false,
    progress: 3,
    maxProgress: 5
  }
]

export const mockChallenges: Challenge[] = [
  {
    id: 'ch-001',
    title: '이번 주 유기농 챌린지',
    description: '유기농 제품 3개 이상 구매하고 100 GST 받기',
    reward: 100,
    deadline: new Date('2024-03-22T23:59:59'),
    completed: false
  },
  {
    id: 'ch-002',
    title: '농장 방문 미션',
    description: '구리시 협력 농장을 방문하고 인증샷 올리기',
    reward: 250,
    deadline: new Date('2024-03-25T23:59:59'),
    completed: false
  },
  {
    id: 'ch-003',
    title: '친구 초대 이벤트',
    description: '친구를 초대하여 회원가입시키고 300 GST 받기',
    reward: 300,
    deadline: new Date('2024-03-30T23:59:59'),
    completed: true
  }
]

export const mockLeaderboard: UserRanking[] = [
  { rank: 1, username: '김구리', level: 'Gold', points: 15420 },
  { rank: 2, username: '이농부', level: 'Gold', points: 14280 },
  { rank: 3, username: '박상생', level: 'Silver', points: 12150 },
  { rank: 4, username: '최친환경', level: 'Silver', points: 11850 },
  { rank: 5, username: '정지역', level: 'Silver', points: 10920 },
  { rank: 6, username: '윤지속', level: 'Bronze', points: 9750 },
  { rank: 7, username: '조미래', level: 'Bronze', points: 8630 },
  { rank: 8, username: '한투명', level: 'Bronze', points: 7890 },
  { rank: 9, username: '강신뢰', level: 'Bronze', points: 6720 },
  { rank: 10, username: '송혁신', level: 'Bronze', points: 5940 }
]

export const mockTokenSystem: TokenSystem = {
  balance: mockUser.gstBalance,
  level: mockUser.level,
  earnHistory: mockTokenTransactions,
  earnMethods: {
    purchase: '지역농산물 구매 시 5% 적립',
    eco: '친환경 활동 참여 시 보너스',
    social: '커뮤니티 활동 시 추가 토큰'
  },
  gamification: {
    achievements: mockAchievements,
    leaderboard: mockLeaderboard,
    challenges: mockChallenges
  }
}

export const getLevelColor = (level: string) => {
  switch (level) {
    case 'Bronze': return 'text-orange-600'
    case 'Silver': return 'text-gray-600'
    case 'Gold': return 'text-yellow-600'
    default: return 'text-gray-600'
  }
}

export const getLevelBadgeColor = (level: string) => {
  switch (level) {
    case 'Bronze': return 'bg-orange-100 text-orange-800 border-orange-200'
    case 'Silver': return 'bg-gray-100 text-gray-800 border-gray-200'
    case 'Gold': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    default: return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}
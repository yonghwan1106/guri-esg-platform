export interface ProductJourney {
  stage: 'farm' | 'processing' | 'wholesale' | 'retail'
  timestamp: Date
  location: string
  price: number
  quality: QualityMetrics
  blockchain_hash: string
}

export interface QualityMetrics {
  freshness: number // 0-100
  organic: boolean
  pesticide_free: boolean
  temperature: number
  humidity: number
}

export interface PriceDistribution {
  farmer: number
  processing: number
  wholesale: number
  retail: number
}

export interface TokenTransaction {
  id: string
  type: 'earn' | 'spend'
  amount: number
  reason: string
  timestamp: Date
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  progress: number
  maxProgress: number
}

export interface Challenge {
  id: string
  title: string
  description: string
  reward: number
  deadline: Date
  completed: boolean
}

export interface UserRanking {
  rank: number
  username: string
  level: string
  points: number
}

export interface ESGMetrics {
  environmental: {
    carbonFootprint: number
    waterUsage: number
    organicRatio: number
    wasteReduction: number
  }
  social: {
    farmerIncomeIncrease: number
    jobsCreated: number
    communityPrograms: number
    genderDiversity: number
  }
  governance: {
    transparency: number
    stakeholderParticipation: number
    complianceRate: number
  }
}

export interface KPIWidget {
  title: string
  value: string | number
  unit: string
  trend: 'up' | 'down' | 'stable'
  percentage: number
}

export interface FarmProduct {
  id: string
  name: string
  farmer: string
  location: string
  plantedDate: Date
  harvestDate: Date
  price: number
  quality: QualityMetrics
  journey: ProductJourney[]
  qrCode: string
}

export interface User {
  id: string
  name: string
  email: string
  role: 'farmer' | 'consumer' | 'distributor'
  gstBalance: number
  level: 'Bronze' | 'Silver' | 'Gold'
  achievements: Achievement[]
  totalEarnings: number
}

export interface TokenSystem {
  balance: number
  level: 'Bronze' | 'Silver' | 'Gold'
  earnHistory: TokenTransaction[]
  earnMethods: {
    purchase: string
    eco: string
    social: string
  }
  gamification: {
    achievements: Achievement[]
    leaderboard: UserRanking[]
    challenges: Challenge[]
  }
}
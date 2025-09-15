import { FarmProduct, ProductJourney, QualityMetrics } from '@/types'

const generateMockQuality = (): QualityMetrics => ({
  freshness: Math.floor(Math.random() * 20) + 80, // 80-100
  organic: Math.random() > 0.3,
  pesticide_free: Math.random() > 0.2,
  temperature: Math.floor(Math.random() * 10) + 2, // 2-12°C
  humidity: Math.floor(Math.random() * 20) + 60, // 60-80%
})

const generateMockJourney = (productId: string): ProductJourney[] => {
  const baseDate = new Date('2024-03-01')

  return [
    {
      stage: 'farm',
      timestamp: new Date(baseDate.getTime() + 0 * 24 * 60 * 60 * 1000),
      location: '경기도 구리시 농민마을',
      price: 1500,
      quality: generateMockQuality(),
      blockchain_hash: `0x${Math.random().toString(16).substr(2, 40)}`
    },
    {
      stage: 'processing',
      timestamp: new Date(baseDate.getTime() + 3 * 24 * 60 * 60 * 1000),
      location: '구리농수산물공사 가공센터',
      price: 1800,
      quality: generateMockQuality(),
      blockchain_hash: `0x${Math.random().toString(16).substr(2, 40)}`
    },
    {
      stage: 'wholesale',
      timestamp: new Date(baseDate.getTime() + 5 * 24 * 60 * 60 * 1000),
      location: '가락시장 도매상',
      price: 2200,
      quality: generateMockQuality(),
      blockchain_hash: `0x${Math.random().toString(16).substr(2, 40)}`
    },
    {
      stage: 'retail',
      timestamp: new Date(baseDate.getTime() + 7 * 24 * 60 * 60 * 1000),
      location: '이마트 구리점',
      price: 2800,
      quality: generateMockQuality(),
      blockchain_hash: `0x${Math.random().toString(16).substr(2, 40)}`
    }
  ]
}

export const mockProducts: FarmProduct[] = [
  {
    id: 'guri-tomato-001',
    name: '구리 방울토마토',
    farmer: '김농부',
    location: '경기도 구리시 토평동',
    plantedDate: new Date('2024-02-01'),
    harvestDate: new Date('2024-03-01'),
    price: 2800,
    quality: generateMockQuality(),
    journey: generateMockJourney('guri-tomato-001'),
    qrCode: 'https://guri-esg.vercel.app/track/guri-tomato-001'
  },
  {
    id: 'guri-lettuce-002',
    name: '유기농 상추',
    farmer: '이채소',
    location: '경기도 구리시 사노동',
    plantedDate: new Date('2024-02-15'),
    harvestDate: new Date('2024-03-15'),
    price: 2100,
    quality: generateMockQuality(),
    journey: generateMockJourney('guri-lettuce-002'),
    qrCode: 'https://guri-esg.vercel.app/track/guri-lettuce-002'
  },
  {
    id: 'guri-cucumber-003',
    name: '무농약 오이',
    farmer: '박건강',
    location: '경기도 구리시 아천동',
    plantedDate: new Date('2024-01-20'),
    harvestDate: new Date('2024-02-28'),
    price: 1900,
    quality: generateMockQuality(),
    journey: generateMockJourney('guri-cucumber-003'),
    qrCode: 'https://guri-esg.vercel.app/track/guri-cucumber-003'
  },
  {
    id: 'guri-spinach-004',
    name: '친환경 시금치',
    farmer: '최신선',
    location: '경기도 구리시 인창동',
    plantedDate: new Date('2024-02-10'),
    harvestDate: new Date('2024-03-10'),
    price: 1600,
    quality: generateMockQuality(),
    journey: generateMockJourney('guri-spinach-004'),
    qrCode: 'https://guri-esg.vercel.app/track/guri-spinach-004'
  },
  {
    id: 'guri-carrot-005',
    name: '달콤한 당근',
    farmer: '정뿌리',
    location: '경기도 구리시 교문동',
    plantedDate: new Date('2024-01-01'),
    harvestDate: new Date('2024-02-20'),
    price: 1400,
    quality: generateMockQuality(),
    journey: generateMockJourney('guri-carrot-005'),
    qrCode: 'https://guri-esg.vercel.app/track/guri-carrot-005'
  }
]

export const getProductById = (id: string): FarmProduct | undefined => {
  return mockProducts.find(product => product.id === id)
}

export const getAllProducts = (): FarmProduct[] => {
  return mockProducts
}
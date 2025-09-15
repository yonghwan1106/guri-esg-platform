'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { QrCode, Search, Leaf, Shield, Truck, ShoppingCart, Eye, MapPin, Clock, Thermometer } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockProducts, getProductById } from '@/data/mockProducts'
import { FarmProduct } from '@/types'
import { formatDate, formatCurrency } from '@/lib/utils'

export default function PlatformPage() {
  const [selectedProduct, setSelectedProduct] = useState<FarmProduct | null>(null)
  const [isScanning, setIsScanning] = useState(false)

  const handleQRScan = () => {
    setIsScanning(true)
    // 실제 QR 스캔 시뮬레이션
    setTimeout(() => {
      const randomProduct = mockProducts[Math.floor(Math.random() * mockProducts.length)]
      setSelectedProduct(randomProduct)
      setIsScanning(false)
    }, 2000)
  }

  const handleProductSelect = (productId: string) => {
    const product = getProductById(productId)
    if (product) {
      setSelectedProduct(product)
    }
  }

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case 'farm': return <Leaf className="w-5 h-5 text-green-500" />
      case 'processing': return <Shield className="w-5 h-5 text-blue-500" />
      case 'wholesale': return <Truck className="w-5 h-5 text-orange-500" />
      case 'retail': return <ShoppingCart className="w-5 h-5 text-purple-500" />
      default: return <div className="w-5 h-5" />
    }
  }

  const getStageTitle = (stage: string) => {
    switch (stage) {
      case 'farm': return '농장'
      case 'processing': return '가공'
      case 'wholesale': return '도매'
      case 'retail': return '소매'
      default: return stage
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-emerald-500" />
            <span className="text-xl font-bold gradient-text">구리상생 ESG</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/platform" className="text-emerald-500 font-semibold">플랫폼</Link>
            <Link href="/token" className="hover:text-emerald-500 transition-colors">토큰</Link>
            <Link href="/esg" className="hover:text-emerald-500 transition-colors">ESG</Link>
            <Link href="/chat" className="hover:text-emerald-500 transition-colors">AI 상담</Link>
          </div>

          <Link href="/">
            <Button variant="outline">홈으로</Button>
          </Link>
        </nav>
      </header>

      <div className="pt-20 pb-16 px-4">
        <div className="container mx-auto">
          {/* 페이지 제목 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-4">
              <span className="gradient-text">농산물 투명성 플랫폼</span>
            </h1>
            <p className="text-xl text-gray-600">QR코드로 농장에서 식탁까지, 전 과정을 투명하게</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* QR 스캐너 섹션 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <QrCode className="w-6 h-6 text-emerald-500" />
                    QR 코드 스캐너
                  </CardTitle>
                  <CardDescription>
                    농산물 포장지의 QR코드를 스캔하여 이력을 확인하세요
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center">
                    {isScanning ? (
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
                        <p className="text-gray-600">QR코드 스캔 중...</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600">카메라를 농산물 QR코드에 대세요</p>
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={handleQRScan}
                    disabled={isScanning}
                    className="w-full"
                    variant="emerald"
                  >
                    {isScanning ? '스캔 중...' : 'QR 스캔 시작'}
                  </Button>

                  <div className="border-t pt-4">
                    <h4 className="font-semibold mb-2">또는 샘플 상품 선택</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {mockProducts.slice(0, 3).map((product) => (
                        <Button
                          key={product.id}
                          variant="outline"
                          onClick={() => handleProductSelect(product.id)}
                          className="justify-start"
                        >
                          <Search className="w-4 h-4 mr-2" />
                          {product.name} - {product.farmer}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* 이력추적 결과 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {selectedProduct ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-6 h-6 text-blue-500" />
                      {selectedProduct.name} 이력정보
                    </CardTitle>
                    <CardDescription>
                      블록체인으로 검증된 투명한 유통 정보
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* 기본 정보 */}
                    <div className="bg-emerald-50 rounded-lg p-4">
                      <h4 className="font-semibold text-emerald-800 mb-2">생산 정보</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">농부:</span>
                          <span className="font-medium ml-2">{selectedProduct.farmer}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">위치:</span>
                          <span className="font-medium ml-2">{selectedProduct.location}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">파종일:</span>
                          <span className="font-medium ml-2">{formatDate(selectedProduct.plantedDate)}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">수확일:</span>
                          <span className="font-medium ml-2">{formatDate(selectedProduct.harvestDate)}</span>
                        </div>
                      </div>
                    </div>

                    {/* 품질 정보 */}
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-3">품질 지표</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm">신선도: {selectedProduct.quality.freshness}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Thermometer className="w-4 h-4 text-blue-500" />
                          <span className="text-sm">온도: {selectedProduct.quality.temperature}°C</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                          <span className="text-sm">유기농: {selectedProduct.quality.organic ? '인증' : '일반'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-green-500" />
                          <span className="text-sm">무농약: {selectedProduct.quality.pesticide_free ? '인증' : '일반'}</span>
                        </div>
                      </div>
                    </div>

                    {/* 유통 경로 */}
                    <div>
                      <h4 className="font-semibold mb-4">유통 경로</h4>
                      <div className="space-y-4">
                        {selectedProduct.journey.map((step, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-4 p-3 bg-white rounded-lg border"
                          >
                            <div className="flex flex-col items-center">
                              {getStageIcon(step.stage)}
                              {index < selectedProduct.journey.length - 1 && (
                                <div className="w-px h-6 bg-gray-300 mt-2"></div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h5 className="font-medium">{getStageTitle(step.stage)}</h5>
                                <span className="text-sm text-gray-500">{formatCurrency(step.price)}</span>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  <span>{step.location}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{formatDate(step.timestamp)}</span>
                                </div>
                              </div>
                              <div className="text-xs text-gray-400 mt-1 font-mono">
                                해시: {step.blockchain_hash.substring(0, 20)}...
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* 가격 투명성 */}
                    <div className="bg-purple-50 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-800 mb-3">가격 투명성</h4>
                      <div className="space-y-2">
                        {selectedProduct.journey.map((step, index) => {
                          const percentage = ((step.price / selectedProduct.price) * 100).toFixed(1)
                          return (
                            <div key={index} className="flex items-center justify-between">
                              <span className="text-sm">{getStageTitle(step.stage)}</span>
                              <div className="flex items-center gap-2">
                                <div className="w-20 bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-purple-500 h-2 rounded-full"
                                    style={{ width: `${percentage}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm font-medium w-16 text-right">
                                  {formatCurrency(step.price)}
                                </span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="h-full flex items-center justify-center">
                  <CardContent className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                      <Search className="w-16 h-16 mx-auto" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">
                      농산물을 선택하세요
                    </h3>
                    <p className="text-gray-500">
                      QR코드를 스캔하거나 샘플 상품을 선택하여<br />
                      투명한 이력정보를 확인해보세요
                    </p>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>

          {/* 하단 통계 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            <Card>
              <CardContent className="text-center py-6">
                <div className="text-3xl font-bold text-emerald-500 mb-2">100%</div>
                <div className="text-gray-600">블록체인 검증</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="text-center py-6">
                <div className="text-3xl font-bold text-blue-500 mb-2">95%</div>
                <div className="text-gray-600">투명성 확보</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="text-center py-6">
                <div className="text-3xl font-bold text-purple-500 mb-2">24/7</div>
                <div className="text-gray-600">실시간 추적</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="text-center py-6">
                <div className="text-3xl font-bold text-orange-500 mb-2">1,247</div>
                <div className="text-gray-600">참여 농민</div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
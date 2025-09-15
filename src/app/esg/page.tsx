'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Leaf, Users, Shield, Award, Target, Calendar, ArrowUp } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockESGMetrics, mockKPIWidgets, monthlyData, unSDGGoals, impactStories, getCategoryIcon, getCategoryColor } from '@/data/mockESG'
import { formatNumber } from '@/lib/utils'

export default function ESGPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'environmental' | 'social' | 'governance' | 'sdg'>('overview')

  const tabs = [
    { id: 'overview', label: '전체 현황', icon: TrendingUp },
    { id: 'environmental', label: '환경 (E)', icon: Leaf },
    { id: 'social', label: '사회 (S)', icon: Users },
    { id: 'governance', label: '지배구조 (G)', icon: Shield },
    { id: 'sdg', label: 'UN SDGs', icon: Target }
  ]

  const getMetricColor = (value: number, type: 'percentage' | 'absolute') => {
    if (type === 'percentage') {
      if (value >= 80) return 'text-green-600'
      if (value >= 60) return 'text-yellow-600'
      return 'text-red-600'
    }
    return 'text-blue-600'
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
            <Link href="/platform" className="hover:text-emerald-500 transition-colors">플랫폼</Link>
            <Link href="/token" className="hover:text-emerald-500 transition-colors">토큰</Link>
            <Link href="/esg" className="text-emerald-500 font-semibold">ESG</Link>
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
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold mb-4">
              <span className="gradient-text">ESG 성과 대시보드</span>
            </h1>
            <p className="text-xl text-gray-600">환경·사회·지배구조 측면에서 창출하는 지속가능한 가치</p>
          </motion.div>

          {/* 핵심 KPI 요약 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6 text-center">
                  <Leaf className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-green-800 mb-2">환경 (Environmental)</h3>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-green-600">{mockESGMetrics.environmental.carbonFootprint}kg</div>
                    <div className="text-sm text-green-700">탄소배출 감소량</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6 text-center">
                  <Users className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">사회 (Social)</h3>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-blue-600">{mockESGMetrics.social.farmerIncomeIncrease}%</div>
                    <div className="text-sm text-blue-700">농민 소득 증가율</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-6 text-center">
                  <Shield className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-purple-800 mb-2">지배구조 (Governance)</h3>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-purple-600">{mockESGMetrics.governance.transparency}%</div>
                    <div className="text-sm text-purple-700">투명성 지수</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* 탭 네비게이션 */}
          <div className="flex flex-wrap gap-2 mb-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? 'default' : 'outline'}
                  onClick={() => setActiveTab(tab.id as any)}
                  className="flex items-center gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </Button>
              )
            })}
          </div>

          {/* 탭 컨텐츠 */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* 실시간 KPI */}
                <div>
                  <h2 className="text-2xl font-bold mb-6">실시간 ESG 지표</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockKPIWidgets.map((widget, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card>
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-medium text-gray-600">{widget.title}</h4>
                              <div className="flex items-center gap-1 text-green-500">
                                <ArrowUp className="w-4 h-4" />
                                <span className="text-sm font-medium">{widget.percentage}%</span>
                              </div>
                            </div>
                            <div className="text-3xl font-bold mb-2">
                              {formatNumber(widget.value)} {widget.unit}
                            </div>
                            <div className="text-sm text-gray-500">전월 대비 증가</div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* 임팩트 스토리 */}
                <div>
                  <h2 className="text-2xl font-bold mb-6">임팩트 스토리</h2>
                  <div className="space-y-4">
                    {impactStories.map((story, index) => (
                      <motion.div
                        key={story.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card>
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                              <div className={`p-3 rounded-full ${getCategoryColor(story.category)}`}>
                                <span className="text-2xl">{getCategoryIcon(story.category)}</span>
                              </div>
                              <div className="flex-1">
                                <h3 className="text-xl font-bold mb-2">{story.title}</h3>
                                <p className="text-gray-600 mb-3">{story.description}</p>
                                <div className="flex items-center gap-4">
                                  <div className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
                                    {story.impact}
                                  </div>
                                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                                    <Calendar className="w-4 h-4" />
                                    {story.date}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'environmental' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">
                        {formatNumber(mockESGMetrics.environmental.carbonFootprint)}
                      </div>
                      <div className="text-sm text-gray-600">탄소배출 감소 (kg CO2)</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        {formatNumber(mockESGMetrics.environmental.waterUsage)}
                      </div>
                      <div className="text-sm text-gray-600">물 사용량 절약 (리터)</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className={`text-3xl font-bold mb-2 ${getMetricColor(mockESGMetrics.environmental.organicRatio, 'percentage')}`}>
                        {mockESGMetrics.environmental.organicRatio}%
                      </div>
                      <div className="text-sm text-gray-600">유기농 제품 비율</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className={`text-3xl font-bold mb-2 ${getMetricColor(mockESGMetrics.environmental.wasteReduction, 'percentage')}`}>
                        {mockESGMetrics.environmental.wasteReduction}%
                      </div>
                      <div className="text-sm text-gray-600">폐기물 감소율</div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>월별 환경 성과 추이</CardTitle>
                    <CardDescription>지난 6개월간 환경 지표 변화</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {monthlyData.environmental.map((data, index) => (
                        <div key={index} className="grid grid-cols-5 gap-4 items-center">
                          <div className="font-medium">{data.month}</div>
                          <div className="text-sm">
                            <div className="font-medium">{formatNumber(data.carbon)}kg</div>
                            <div className="text-gray-500">탄소감소</div>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{formatNumber(data.water)}L</div>
                            <div className="text-gray-500">물절약</div>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{data.organic}%</div>
                            <div className="text-gray-500">유기농</div>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{data.waste}%</div>
                            <div className="text-gray-500">폐기물감소</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'social' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        {mockESGMetrics.social.farmerIncomeIncrease}%
                      </div>
                      <div className="text-sm text-gray-600">농민 소득 증가율</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-2">
                        {formatNumber(mockESGMetrics.social.jobsCreated)}
                      </div>
                      <div className="text-sm text-gray-600">일자리 창출 (개)</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-emerald-600 mb-2">
                        {mockESGMetrics.social.communityPrograms}
                      </div>
                      <div className="text-sm text-gray-600">커뮤니티 프로그램</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className={`text-3xl font-bold mb-2 ${getMetricColor(mockESGMetrics.social.genderDiversity, 'percentage')}`}>
                        {mockESGMetrics.social.genderDiversity}%
                      </div>
                      <div className="text-sm text-gray-600">성별 다양성</div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>월별 사회적 성과 추이</CardTitle>
                    <CardDescription>지난 6개월간 사회적 가치 창출 현황</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {monthlyData.social.map((data, index) => (
                        <div key={index} className="grid grid-cols-5 gap-4 items-center">
                          <div className="font-medium">{data.month}</div>
                          <div className="text-sm">
                            <div className="font-medium">{data.income}%</div>
                            <div className="text-gray-500">소득증가</div>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{data.jobs}개</div>
                            <div className="text-gray-500">일자리</div>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{data.programs}개</div>
                            <div className="text-gray-500">프로그램</div>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{data.diversity}%</div>
                            <div className="text-gray-500">다양성</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'governance' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className={`text-3xl font-bold mb-2 ${getMetricColor(mockESGMetrics.governance.transparency, 'percentage')}`}>
                        {mockESGMetrics.governance.transparency}%
                      </div>
                      <div className="text-sm text-gray-600">투명성 지수</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className={`text-3xl font-bold mb-2 ${getMetricColor(mockESGMetrics.governance.stakeholderParticipation, 'percentage')}`}>
                        {mockESGMetrics.governance.stakeholderParticipation}%
                      </div>
                      <div className="text-sm text-gray-600">이해관계자 참여도</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className={`text-3xl font-bold mb-2 ${getMetricColor(mockESGMetrics.governance.complianceRate, 'percentage')}`}>
                        {mockESGMetrics.governance.complianceRate}%
                      </div>
                      <div className="text-sm text-gray-600">규정 준수율</div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>월별 거버넌스 성과 추이</CardTitle>
                    <CardDescription>지난 6개월간 지배구조 개선 현황</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {monthlyData.governance.map((data, index) => (
                        <div key={index} className="grid grid-cols-4 gap-4 items-center">
                          <div className="font-medium">{data.month}</div>
                          <div className="text-sm">
                            <div className="font-medium">{data.transparency}%</div>
                            <div className="text-gray-500">투명성</div>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{data.participation}%</div>
                            <div className="text-gray-500">참여도</div>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{data.compliance}%</div>
                            <div className="text-gray-500">규정준수</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'sdg' && (
              <div className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-6 h-6 text-blue-500" />
                      UN 지속가능발전목표 (SDGs) 기여도
                    </CardTitle>
                    <CardDescription>
                      구리상생 플랫폼이 기여하는 UN SDGs 17개 목표 중 주요 항목
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {unSDGGoals.map((goal, index) => (
                        <motion.div
                          key={goal.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Card className="h-full">
                            <CardContent className="p-6">
                              <div className="flex items-center gap-3 mb-4">
                                <span className="text-2xl">{goal.icon}</span>
                                <div className="text-sm font-medium text-gray-600">SDG {goal.id}</div>
                              </div>
                              <h3 className="font-bold mb-3">{goal.title}</h3>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span>기여도</span>
                                  <span className="font-medium">{goal.progress}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                                    style={{ width: `${goal.progress}%` }}
                                  ></div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </motion.div>

          {/* 하단 인증 섹션 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center"
          >
            <Card className="bg-emerald-50 border-emerald-200">
              <CardContent className="p-8">
                <Award className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-emerald-800 mb-4">ESG 우수기업 인증</h3>
                <p className="text-emerald-700 mb-6">
                  블록체인 기반 투명성과 지속가능한 가치 창출로<br />
                  정부 및 국제기구로부터 인정받은 ESG 우수사례
                </p>
                <div className="flex justify-center gap-8 text-sm text-emerald-600">
                  <div>🏆 농림축산식품부 장관상</div>
                  <div>🌟 UN Global Compact 참여</div>
                  <div>✅ K-ESG 가이드라인 준수</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
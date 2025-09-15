'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Coins, Trophy, Target, Users, Gift, TrendingUp, Star, Calendar, ArrowUp, ArrowDown, Leaf } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockTokenSystem, mockUser, getLevelColor, getLevelBadgeColor } from '@/data/mockToken'
import { formatNumber, formatDateTime } from '@/lib/utils'

export default function TokenPage() {
  const [activeTab, setActiveTab] = useState<'wallet' | 'earn' | 'achievements' | 'leaderboard'>('wallet')

  const tabs = [
    { id: 'wallet', label: '내 지갑', icon: Coins },
    { id: 'earn', label: '적립 방법', icon: TrendingUp },
    { id: 'achievements', label: '업적', icon: Trophy },
    { id: 'leaderboard', label: '리더보드', icon: Users }
  ]

  const earnMethods = [
    {
      title: '농산물 구매',
      description: '지역 농산물 구매 시 구매금액의 5% 적립',
      reward: '5%',
      icon: '🛒',
      color: 'bg-emerald-50 border-emerald-200'
    },
    {
      title: '친환경 활동',
      description: '유기농 제품 구매, 재활용 포장재 사용',
      reward: '50-200 GST',
      icon: '🌱',
      color: 'bg-green-50 border-green-200'
    },
    {
      title: '농장 체험',
      description: '협력 농장 방문 및 체험 프로그램 참여',
      reward: '200-500 GST',
      icon: '🚜',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      title: '커뮤니티 활동',
      description: 'SNS 리뷰 작성, 친구 추천, 이벤트 참여',
      reward: '25-300 GST',
      icon: '👥',
      color: 'bg-purple-50 border-purple-200'
    }
  ]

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
            <Link href="/token" className="text-emerald-500 font-semibold">토큰</Link>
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
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold mb-4">
              <span className="gradient-text">지역상생토큰 (GST)</span>
            </h1>
            <p className="text-xl text-gray-600">구매부터 친환경 활동까지, 모든 참여에 보상을</p>
          </motion.div>

          {/* 사용자 요약 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="bg-token-gradient text-white border-0">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{mockUser.name}님</h2>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelBadgeColor(mockUser.level)} bg-white/20 text-white border-white/30`}>
                        {mockUser.level} 등급
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold mb-1">{formatNumber(mockUser.gstBalance)} GST</div>
                    <div className="text-sm opacity-90">현재 보유량</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-xl font-bold">{formatNumber(mockUser.totalEarnings)}</div>
                    <div className="text-sm opacity-90">총 적립</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold">{mockTokenSystem.gamification.achievements.filter(a => a.unlocked).length}</div>
                    <div className="text-sm opacity-90">달성 업적</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold">#{mockTokenSystem.gamification.leaderboard.find(u => u.username === mockUser.name)?.rank}</div>
                    <div className="text-sm opacity-90">순위</div>
                  </div>
                </div>
              </CardContent>
            </Card>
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
            {activeTab === 'wallet' && (
              <div className="space-y-6">
                {/* 최근 거래 내역 */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-blue-500" />
                      최근 거래 내역
                    </CardTitle>
                    <CardDescription>지난 30일간의 GST 적립 및 사용 내역</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockTokenSystem.earnHistory.map((transaction) => (
                        <motion.div
                          key={transaction.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${transaction.type === 'earn' ? 'bg-green-100' : 'bg-red-100'}`}>
                              {transaction.type === 'earn' ? (
                                <ArrowUp className="w-4 h-4 text-green-600" />
                              ) : (
                                <ArrowDown className="w-4 h-4 text-red-600" />
                              )}
                            </div>
                            <div>
                              <div className="font-medium">{transaction.reason}</div>
                              <div className="text-sm text-gray-500">{formatDateTime(transaction.timestamp)}</div>
                            </div>
                          </div>
                          <div className={`font-bold ${transaction.type === 'earn' ? 'text-green-600' : 'text-red-600'}`}>
                            {transaction.type === 'earn' ? '+' : '-'}{formatNumber(transaction.amount)} GST
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'earn' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {earnMethods.map((method, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className={`h-full border-2 ${method.color}`}>
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="text-3xl">{method.icon}</div>
                            <div className="flex-1">
                              <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                              <p className="text-gray-600 mb-4">{method.description}</p>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500">적립 보상</span>
                                <span className="font-bold text-emerald-600">{method.reward}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* 진행 중인 챌린지 */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-purple-500" />
                      진행 중인 챌린지
                    </CardTitle>
                    <CardDescription>제한 시간 내에 완료하고 보상을 받으세요</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockTokenSystem.gamification.challenges.filter(c => !c.completed).map((challenge) => (
                        <motion.div
                          key={challenge.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center justify-between p-4 border border-purple-200 rounded-lg bg-purple-50"
                        >
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{challenge.title}</h4>
                            <p className="text-sm text-gray-600 mb-2">{challenge.description}</p>
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <Gift className="w-4 h-4 text-purple-500" />
                                <span className="font-medium">{formatNumber(challenge.reward)} GST</span>
                              </div>
                              <div className="flex items-center gap-1 text-gray-500">
                                <Calendar className="w-4 h-4" />
                                <span>{formatDateTime(challenge.deadline)}</span>
                              </div>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            참여하기
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockTokenSystem.gamification.achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className={`h-full ${achievement.unlocked ? 'border-yellow-300 bg-yellow-50' : 'border-gray-200'}`}>
                        <CardContent className="p-6 text-center">
                          <div className="text-4xl mb-3">{achievement.icon}</div>
                          <h3 className="font-bold mb-2">{achievement.title}</h3>
                          <p className="text-sm text-gray-600 mb-4">{achievement.description}</p>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>진행도</span>
                              <span>{achievement.progress}/{achievement.maxProgress}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${achievement.unlocked ? 'bg-yellow-500' : 'bg-blue-500'}`}
                                style={{ width: `${Math.min((achievement.progress / achievement.maxProgress) * 100, 100)}%` }}
                              ></div>
                            </div>
                          </div>

                          {achievement.unlocked && (
                            <div className="mt-4 flex items-center justify-center gap-2 text-yellow-600">
                              <Trophy className="w-4 h-4" />
                              <span className="font-medium text-sm">달성 완료!</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'leaderboard' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-purple-500" />
                      이번 달 리더보드
                    </CardTitle>
                    <CardDescription>GST 적립량 기준 상위 랭킹</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockTokenSystem.gamification.leaderboard.map((user, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`flex items-center justify-between p-4 rounded-lg ${
                            user.username === mockUser.name ? 'bg-emerald-50 border border-emerald-200' : 'bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                              user.rank <= 3 ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-600'
                            }`}>
                              {user.rank <= 3 ? (
                                user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : '🥉'
                              ) : (
                                user.rank
                              )}
                            </div>
                            <div>
                              <div className="font-medium flex items-center gap-2">
                                {user.username}
                                {user.username === mockUser.name && (
                                  <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full">나</span>
                                )}
                              </div>
                              <div className={`text-sm ${getLevelColor(user.level)}`}>{user.level} 등급</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{formatNumber(user.points)} GST</div>
                            <div className="text-sm text-gray-500">총 적립</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
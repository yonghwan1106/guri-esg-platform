'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Shield, Users, Award } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <Leaf className="w-8 h-8 text-emerald-500" />
            <span className="text-xl font-bold gradient-text">구리상생 ESG</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/platform" className="hover:text-emerald-500 transition-colors">플랫폼</Link>
            <Link href="/token" className="hover:text-emerald-500 transition-colors">토큰</Link>
            <Link href="/esg" className="hover:text-emerald-500 transition-colors">ESG</Link>
            <Link href="/chat" className="hover:text-emerald-500 transition-colors">AI 상담</Link>
          </div>

          <Link href="/platform">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-emerald-500 text-white px-6 py-2 rounded-full hover:bg-emerald-600 transition-colors"
            >
              체험하기
            </motion.button>
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-sm text-gray-500 mb-4 font-medium">
              구리농수산물공사 혁신 아이디어 공모전 출품작
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              농산물 유통의 혁신,{' '}
              <span className="gradient-text">투명성의 시작</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              블록체인으로 연결하는 농민과 소비자의 신뢰
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/platform">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-hero-gradient text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center gap-2 justify-center"
                >
                  플랫폼 체험하기 <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>

              <Link href="/esg">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-emerald-500 text-emerald-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-emerald-50 transition-colors"
                >
                  ESG 성과 보기
                </motion.button>
              </Link>
            </div>

            {/* 성과 지표 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass rounded-2xl p-6"
              >
                <div className="text-3xl font-bold text-emerald-500 mb-2">95%</div>
                <div className="text-gray-600">투명성 확보율</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass rounded-2xl p-6"
              >
                <div className="text-3xl font-bold text-blue-600 mb-2">1,247명</div>
                <div className="text-gray-600">참여 농민</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass rounded-2xl p-6"
              >
                <div className="text-3xl font-bold text-purple-600 mb-2">30%</div>
                <div className="text-gray-600">탄소배출 감소</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 문제점 제시 섹션 */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">현재 농산물 유통의 문제점</h2>
            <p className="text-xl text-gray-600">투명하지 않은 유통 구조가 가져오는 문제들</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-red-50 border border-red-200 rounded-2xl p-6"
            >
              <div className="text-red-500 mb-4">
                <Shield className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold mb-2">불투명한 유통경로</h3>
              <p className="text-gray-600">농산물의 원산지와 유통과정을 소비자가 확인하기 어려움</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-orange-50 border border-orange-200 rounded-2xl p-6"
            >
              <div className="text-orange-500 mb-4">
                <Users className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold mb-2">불공정한 수익배분</h3>
              <p className="text-gray-600">중간 유통업체가 과도한 마진을 취하여 농민 수익 감소</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6"
            >
              <div className="text-yellow-500 mb-4">
                <Award className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold mb-2">신뢰성 부족</h3>
              <p className="text-gray-600">농산물의 품질과 안전성에 대한 소비자 신뢰 저하</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 솔루션 소개 섹션 */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              <span className="gradient-text">3단계 혁신 솔루션</span>
            </h2>
            <p className="text-xl text-gray-600">블록체인 기술로 농산물 유통을 혁신합니다</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-gradient rounded-2xl p-8 border border-white/20"
            >
              <div className="bg-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <span className="text-white text-2xl font-bold">1</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">투명한 이력추적</h3>
              <p className="text-gray-600 mb-4">
                QR코드 스캔으로 농장에서 식탁까지 전 과정을 실시간으로 추적할 수 있습니다.
              </p>
              <ul className="text-sm text-gray-500">
                <li>• 블록체인 기반 위변조 방지</li>
                <li>• 실시간 온도/습도 모니터링</li>
                <li>• 품질검사 결과 공개</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="card-gradient rounded-2xl p-8 border border-white/20"
            >
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <span className="text-white text-2xl font-bold">2</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">공정한 가격배분</h3>
              <p className="text-gray-600 mb-4">
                중간 마진을 최소화하여 농민에게는 더 많은 수익을, 소비자에게는 합리적 가격을 제공합니다.
              </p>
              <ul className="text-sm text-gray-500">
                <li>• 실시간 가격 투명성</li>
                <li>• 농민 직판 플랫폼</li>
                <li>• 수익배분 자동화</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="card-gradient rounded-2xl p-8 border border-white/20"
            >
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <span className="text-white text-2xl font-bold">3</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">참여형 토큰 생태계</h3>
              <p className="text-gray-600 mb-4">
                지역상생토큰(GST)으로 구매, 친환경 활동 참여 시 리워드를 받고 지역경제를 활성화합니다.
              </p>
              <ul className="text-sm text-gray-500">
                <li>• 구매 시 5% 토큰 적립</li>
                <li>• 친환경 활동 보상</li>
                <li>• 지역상권 연계 혜택</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="py-16 px-4 bg-hero-gradient text-white">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">지금 바로 플랫폼을 체험해보세요</h2>
            <p className="text-xl mb-8 opacity-90">
              구리농수산물공사와 함께하는 농산물 유통 혁신의 첫걸음
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/platform">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold flex items-center gap-2 justify-center"
                >
                  플랫폼 체험하기 <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>

              <Link href="/esg">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  ESG 성과 보기
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-8 h-8 text-emerald-500" />
                <span className="text-xl font-bold">구리상생 ESG</span>
              </div>
              <p className="text-gray-400">
                농산물 유통의 완전한 투명성을 통한 지역상생 생태계 구축
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4">플랫폼</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/platform" className="hover:text-white transition-colors">이력추적</Link></li>
                <li><Link href="/platform" className="hover:text-white transition-colors">투명성 대시보드</Link></li>
                <li><Link href="/platform" className="hover:text-white transition-colors">QR 스캐너</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">토큰 시스템</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/token" className="hover:text-white transition-colors">GST 토큰</Link></li>
                <li><Link href="/token" className="hover:text-white transition-colors">리워드 프로그램</Link></li>
                <li><Link href="/token" className="hover:text-white transition-colors">리더보드</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">ESG</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/esg" className="hover:text-white transition-colors">환경 지표</Link></li>
                <li><Link href="/esg" className="hover:text-white transition-colors">사회적 가치</Link></li>
                <li><Link href="/esg" className="hover:text-white transition-colors">거버넌스</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 구리상생 ESG 플랫폼. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
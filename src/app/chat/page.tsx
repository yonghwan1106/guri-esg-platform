'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Bot, User, Leaf, MessageCircle, Lightbulb, BarChart3, HelpCircle } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Message {
  id: string
  content: string
  sender: 'user' | 'bot'
  timestamp: Date
}

interface QuickAction {
  id: string
  title: string
  question: string
  icon: any
  color: string
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: '안녕하세요! 저는 구리상생 ESG 플랫폼의 AI 어시스턴트입니다. 🌱\n\n다음과 같은 도움을 드릴 수 있어요:\n• 플랫폼 사용법 안내\n• ESG 데이터 분석 및 해석\n• 농산물 이력 정보 조회\n• 토큰 시스템 설명\n• 지속가능한 농업 관련 조언\n\n무엇을 도와드릴까요?',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const quickActions: QuickAction[] = [
    {
      id: '1',
      title: '플랫폼 사용법',
      question: 'QR코드 스캔은 어떻게 하나요?',
      icon: HelpCircle,
      color: 'bg-blue-50 border-blue-200 text-blue-700'
    },
    {
      id: '2',
      title: 'ESG 데이터 분석',
      question: '이번 달 탄소 감축 효과를 분석해주세요',
      icon: BarChart3,
      color: 'bg-green-50 border-green-200 text-green-700'
    },
    {
      id: '3',
      title: '농산물 추천',
      question: '지금 계절에 맞는 유기농 채소를 추천해주세요',
      icon: Lightbulb,
      color: 'bg-purple-50 border-purple-200 text-purple-700'
    },
    {
      id: '4',
      title: 'GST 토큰 안내',
      question: 'GST 토큰은 어떻게 적립하나요?',
      icon: MessageCircle,
      color: 'bg-orange-50 border-orange-200 text-orange-700'
    }
  ]

  const mockResponses = {
    'qr': {
      title: 'QR코드 스캔 방법',
      content: 'QR코드 스캔은 매우 간단합니다! 📱\n\n1. **플랫폼 페이지 방문**: 상단 메뉴에서 "플랫폼"을 클릭하세요\n2. **QR 스캐너 활성화**: "QR 스캔 시작" 버튼을 클릭\n3. **카메라 권한 허용**: 브라우저에서 카메라 접근을 허용해주세요\n4. **농산물 QR코드에 대기**: 포장지나 라벨의 QR코드를 카메라에 비춰주세요\n\n스캔이 완료되면 즉시 농산물의 전체 이력 정보를 확인할 수 있어요!\n\n🔍 **체험해보기**: 샘플 상품으로도 테스트해보실 수 있습니다.'
    },
    'esg': {
      title: '이번 달 ESG 성과 분석',
      content: '이번 달 ESG 성과를 분석해드릴게요! 📊\n\n**🌍 환경 성과 (Environmental)**\n• 탄소 배출 감소: 2,840kg CO2 (전월 대비 +15.3%)\n• 물 사용량 절약: 15,600리터\n• 유기농 제품 비율: 78% (목표 달성!)\n\n**👥 사회적 성과 (Social)**\n• 농민 소득 증가: 23% (전년 동기 대비)\n• 새로운 일자리 창출: 45개\n• 커뮤니티 프로그램: 12개 운영 중\n\n**⚖️ 거버넌스 성과 (Governance)**\n• 투명성 지수: 95% (업계 최고 수준)\n• 이해관계자 참여도: 87%\n\n특히 탄소 배출 감소량이 눈에 띄게 개선되었네요! 🎉'
    },
    'recommendation': {
      title: '계절별 유기농 채소 추천',
      content: '지금 계절에 완벽한 유기농 채소들을 추천해드려요! 🥬\n\n**🌱 3월 추천 농산물**\n\n1. **시금치** (최신선 농장)\n   • 철분과 비타민 풍부\n   • 무농약 인증\n   • 가격: 1,600원/묶음\n\n2. **상추** (이채소 농장)\n   • 유기농 인증\n   • 아삭한 식감\n   • 가격: 2,100원/포기\n\n3. **봄동** (김건강 농장)\n   • 비타민 C 풍부\n   • 친환경 재배\n   • 가격: 1,800원/포기\n\n**💡 조리 팁**\n• 시금치: 살짝 데쳐서 나물로 무침\n• 상추: 쌈채소로 활용\n• 봄동: 된장국이나 김치로 담가 드세요\n\n구매 시 GST 토큰 5% 적립됩니다! 🪙'
    },
    'token': {
      title: 'GST 토큰 적립 방법',
      content: 'GST 토큰 적립 방법을 자세히 안내해드릴게요! 🪙\n\n**💰 주요 적립 방법**\n\n1. **농산물 구매** (가장 기본)\n   • 구매 금액의 5% 즉시 적립\n   • 유기농 제품은 추가 보너스!\n\n2. **친환경 활동**\n   • 재활용 포장재 사용: +50 GST\n   • 대중교통 이용 인증: +30 GST\n   • 친환경 제품 리뷰: +25 GST\n\n3. **커뮤니티 참여**\n   • 농장 체험 프로그램: +200 GST\n   • 친구 추천: +300 GST\n   • SNS 후기 작성: +75 GST\n\n4. **특별 이벤트**\n   • 월간 챌린지 완료: +500 GST\n   • 계절별 이벤트 참여: +100-1000 GST\n\n**🎯 현재 진행 중인 챌린지**\n• 이번 주 유기농 3개 구매하면 +100 GST\n• 농장 방문 인증샷 올리면 +250 GST\n\n토큰 페이지에서 더 자세한 내용을 확인하세요!'
    }
  }

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: content.trim() }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || '응답을 받을 수 없습니다.')
      }

      const data = await response.json()

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.content,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)

    } catch (error) {
      console.error('Chat API 오류:', error)

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: `죄송합니다. 오류가 발생했습니다: ${error instanceof Error ? error.message : '알 수 없는 오류'}`,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, errorMessage])
      setIsTyping(false)
    }
  }

  const handleQuickAction = (action: QuickAction) => {
    sendMessage(action.question)
  }

  const formatMessage = (content: string) => {
    return content.split('\n').map((line, index) => (
      <span key={index}>
        {line}
        {index < content.split('\n').length - 1 && <br />}
      </span>
    ))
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
            <Link href="/esg" className="hover:text-emerald-500 transition-colors">ESG</Link>
            <Link href="/chat" className="text-emerald-500 font-semibold">AI 상담</Link>
          </div>

          <Link href="/">
            <Button variant="outline">홈으로</Button>
          </Link>
        </nav>
      </header>

      <div className="pt-20 pb-4 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* 페이지 제목 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold mb-4">
              <span className="gradient-text">AI 어시스턴트</span>
            </h1>
            <p className="text-xl text-gray-600">Claude Sonnet 4.0 기반 24시간 스마트 상담</p>
          </motion.div>

          {/* 채팅 인터페이스 */}
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
            {/* 빠른 액션 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="xl:col-span-1 order-2 xl:order-1"
            >
              <Card className="h-fit">
                <CardHeader className="pb-4">
                  <CardTitle className="text-base">빠른 질문</CardTitle>
                  <CardDescription className="text-sm">자주 묻는 질문을 클릭하세요</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {quickActions.map((action) => {
                    const Icon = action.icon
                    return (
                      <Button
                        key={action.id}
                        variant="outline"
                        onClick={() => handleQuickAction(action)}
                        className={`w-full justify-start h-auto p-2.5 ${action.color} border hover:scale-105 transition-transform`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 w-full">
                          <Icon className="w-4 h-4 flex-shrink-0" />
                          <div className="text-left min-w-0 flex-1">
                            <div className="font-medium text-xs truncate">{action.title}</div>
                          </div>
                        </div>
                      </Button>
                    )
                  })}
                </CardContent>
              </Card>
            </motion.div>

            {/* 채팅 영역 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="xl:col-span-4 order-1 xl:order-2"
            >
              <Card className="h-[650px] flex flex-col shadow-xl">
                <CardHeader className="flex-shrink-0 border-b bg-gradient-to-r from-blue-50 to-emerald-50">
                  <CardTitle className="flex items-center gap-2">
                    <Bot className="w-6 h-6 text-blue-500" />
                    Claude AI Assistant
                  </CardTitle>
                  <CardDescription>실시간 AI 상담 서비스</CardDescription>
                </CardHeader>

                {/* 메시지 영역 */}
                <CardContent className="flex-1 overflow-y-auto p-0">
                  <div className="space-y-3 p-4">
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-2.5 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        {message.sender === 'bot' && (
                          <div className="w-7 h-7 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <Bot className="w-4 h-4 text-blue-600" />
                          </div>
                        )}

                        <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 shadow-sm ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white'
                            : 'bg-white border border-gray-200 text-gray-800'
                        }`}>
                          <div className="text-sm leading-relaxed whitespace-pre-line">
                            {formatMessage(message.content)}
                          </div>
                          <div className={`text-xs mt-1.5 ${
                            message.sender === 'user' ? 'text-emerald-100' : 'text-gray-400'
                          }`}>
                            {message.timestamp.toLocaleTimeString('ko-KR', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                        </div>

                        {message.sender === 'user' && (
                          <div className="w-7 h-7 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <User className="w-4 h-4 text-emerald-600" />
                          </div>
                        )}
                      </motion.div>
                    ))}

                    {/* 타이핑 인디케이터 */}
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-2.5 justify-start"
                      >
                        <div className="w-7 h-7 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mt-1">
                          <Bot className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="bg-white border border-gray-200 rounded-2xl px-3.5 py-2.5 shadow-sm">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </CardContent>

                {/* 입력 영역 */}
                <div className="flex-shrink-0 border-t bg-gray-50/50 p-4">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage(inputMessage)}
                      placeholder="궁금한 것을 물어보세요... (Enter로 전송)"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all shadow-sm"
                      disabled={isTyping}
                    />
                    <Button
                      onClick={() => sendMessage(inputMessage)}
                      disabled={!inputMessage.trim() || isTyping}
                      size="lg"
                      className="rounded-2xl px-6 shadow-md hover:shadow-lg transition-all"
                      variant="emerald"
                    >
                      <Send className="w-5 h-5" />
                      <span className="ml-2 hidden sm:inline">전송</span>
                    </Button>
                  </div>

                  <div className="text-xs text-gray-500 mt-3 text-center flex items-center justify-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Claude Sonnet 4.0 • 실시간 응답 • 한국어 지원
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
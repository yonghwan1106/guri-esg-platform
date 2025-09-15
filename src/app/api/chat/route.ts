import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const SYSTEM_PROMPT = `당신은 구리상생 블록체인 ESG 플랫폼의 AI 어시스턴트입니다.

플랫폼에 대한 정보:
- 구리농수산물공사 혁신 아이디어 공모전 출품작
- 블록체인 기술을 활용한 농산물 유통 투명성 확보
- 지역상생토큰(GST) 시스템을 통한 참여형 경제 모델
- ESG(환경·사회·지배구조) 성과 측정 및 관리

주요 기능:
1. 농산물 이력추적: QR코드 스캔으로 농장에서 식탁까지 전 과정 추적
2. GST 토큰 시스템: 구매, 친환경 활동 시 토큰 적립 및 리워드
3. ESG 대시보드: 탄소감축, 농민소득증가 등 정량적 성과 측정
4. 투명한 가격 배분: 중간 마진 최소화로 농민-소비자 상생

답변 시 주의사항:
- 친근하고 전문적인 톤으로 답변
- 구체적이고 실용적인 정보 제공
- 플랫폼의 ESG 가치와 혁신성 강조
- 필요시 이모지 사용으로 친근함 표현
- 답변은 한국어로 제공

사용자의 질문에 따라 적절한 카테고리의 정보를 제공하세요.`

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: '메시지를 입력해주세요.' },
        { status: 400 }
      )
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'API 키가 설정되지 않았습니다.' },
        { status: 500 }
      )
    }

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1000,
      temperature: 0.7,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: message
        }
      ]
    })

    const content = response.content[0]
    if (content.type === 'text') {
      return NextResponse.json({
        content: content.text,
        usage: response.usage
      })
    }

    return NextResponse.json(
      { error: '응답을 생성할 수 없습니다.' },
      { status: 500 }
    )

  } catch (error) {
    console.error('Claude API 오류:', error)

    if (error instanceof Error) {
      return NextResponse.json(
        { error: `API 오류: ${error.message}` },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
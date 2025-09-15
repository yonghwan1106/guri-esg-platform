import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '구리상생 블록체인 ESG 플랫폼',
  description: '농산물 유통의 완전한 투명성을 통한 지역상생 생태계 구축',
  keywords: ['블록체인', 'ESG', '농산물', '투명성', '지역상생'],
  authors: [{ name: '구리상생 플랫폼 팀' }],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: '구리상생 블록체인 ESG 플랫폼',
    description: '농산물 유통의 완전한 투명성을 통한 지역상생 생태계 구축',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
          {children}
        </div>
      </body>
    </html>
  )
}
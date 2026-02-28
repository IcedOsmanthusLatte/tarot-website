import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { StarBackground } from '@/components/ui/StarBackground'

export const metadata: Metadata = {
  title: '塔罗占卜 | 探索命运的神秘之旅',
  description: '通过古老的塔罗牌智慧，洞察内心，探索未来。提供专业的塔罗占卜服务。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-[#0d0a1a] text-purple-100 relative">
        <StarBackground />
        <div className="relative z-10">
          <Navbar />
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}

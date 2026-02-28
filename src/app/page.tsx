'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const features = [
  { icon: '🃏', title: '78张完整牌组', desc: '涵盖大阿卡纳22张与小阿卡纳56张，附详细牌义解析' },
  { icon: '🔮', title: '多种牌阵', desc: '支持单张占卜、三牌阵、凯尔特十字等经典牌阵' },
  { icon: '📖', title: '历史记录', desc: '保存每次占卜结果，回顾人生轨迹与成长历程' },
  { icon: '✨', title: '正逆位解读', desc: '全面解析正位与逆位含义，给出更精准的指引' },
]

const spreads = [
  { name: '单张占卜', cards: 1, desc: '聚焦当下，获得一个核心启示', icon: '1️⃣' },
  { name: '三牌阵', cards: 3, desc: '过去·现在·未来，洞察时间的流动', icon: '3️⃣' },
  { name: '凯尔特十字', cards: 10, desc: '深度全面的人生分析牌阵', icon: '✝️' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-purple-900/30 via-transparent to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl mx-auto"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-7xl mb-6"
          >
            🔮
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            <span className="shimmer-text">探索命运的神秘之旅</span>
          </h1>
          <p className="text-purple-300 text-lg md:text-xl mb-10 leading-relaxed">
            通过古老的塔罗牌智慧，洞察内心深处的真实，<br className="hidden md:block" />
            在宇宙的引导下，找到属于你的答案
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/reading">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-purple-700 hover:bg-purple-600 text-white font-medium rounded-xl text-lg shadow-lg shadow-purple-900/50 transition-colors"
              >
                ✨ 立即占卜
              </motion.button>
            </Link>
            <Link href="/cards">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border border-purple-600 hover:border-purple-400 text-purple-300 hover:text-purple-100 font-medium rounded-xl text-lg transition-colors"
              >
                📚 牌义百科
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 牌阵选择 */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-serif text-center text-purple-100 mb-10"
          >
            选择你的牌阵
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spreads.map((spread, i) => (
              <motion.div
                key={spread.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Link href={`/reading?spread=${spread.cards}`}>
                  <div className="group p-6 rounded-2xl border border-purple-800/50 bg-purple-950/40 hover:bg-purple-900/40 hover:border-purple-600/60 transition-all duration-300 cursor-pointer card-glow hover:card-glow-gold text-center">
                    <div className="text-4xl mb-3">{spread.icon}</div>
                    <h3 className="text-xl font-serif text-gold-300 mb-2">{spread.name}</h3>
                    <p className="text-purple-300 text-sm mb-3">{spread.desc}</p>
                    <span className="text-xs text-purple-500 bg-purple-900/50 px-3 py-1 rounded-full">
                      {spread.cards} 张牌
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 功能特性 */}
      <section className="py-16 px-4 bg-purple-950/20">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-serif text-center text-purple-100 mb-10"
          >
            探索更多
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-xl border border-purple-900/50 bg-black/20 text-center"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="text-purple-100 font-medium mb-2">{f.title}</h3>
                <p className="text-purple-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-serif text-purple-100 mb-4">准备好了吗？</h2>
          <p className="text-purple-400 mb-8">注册账户，保存你的每次占卜记录，追踪命运的轨迹</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white rounded-xl font-medium transition-all shadow-lg"
              >
                免费注册
              </motion.button>
            </Link>
            <Link href="/reading">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border border-purple-700 hover:border-purple-500 text-purple-300 hover:text-purple-100 rounded-xl font-medium transition-colors"
              >
                先试试看
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

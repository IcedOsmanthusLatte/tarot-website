'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { tarotCards, TarotCard } from '@/lib/tarot-data'
import { TarotCardComponent } from '@/components/tarot/TarotCard'

const SUIT_LABELS: Record<string, string> = {
  all: '全部',
  major: '大阿卡纳',
  wands: '权杖',
  cups: '圣杯',
  swords: '宝剑',
  pentacles: '星币',
}

export default function CardsPage() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<TarotCard | null>(null)

  const filtered = useMemo(() => {
    return tarotCards.filter(card => {
      const matchFilter =
        filter === 'all' ||
        (filter === 'major' && card.arcana === 'major') ||
        card.suit === filter
      const matchSearch =
        !search ||
        card.name.includes(search) ||
        card.nameEn.toLowerCase().includes(search.toLowerCase()) ||
        card.keywords.some(k => k.includes(search))
      return matchFilter && matchSearch
    })
  }, [filter, search])

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif shimmer-text mb-2">塔罗牌义百科</h1>
          <p className="text-purple-400">探索78张塔罗牌的奥秘与智慧</p>
        </div>

        {/* 筛选栏 */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {Object.entries(SUIT_LABELS).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === key
                    ? 'bg-purple-700 text-white'
                    : 'bg-purple-950/40 border border-purple-800/50 text-purple-300 hover:border-purple-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索牌名或关键词..."
            className="sm:ml-auto px-4 py-2 bg-purple-950/40 border border-purple-800/60 rounded-lg text-purple-100 placeholder-purple-600 focus:outline-none focus:border-purple-500 text-sm w-full sm:w-48"
          />
        </div>

        <p className="text-purple-500 text-sm mb-6">共 {filtered.length} 张</p>

        {/* 卡牌网格 */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {filtered.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.02 }}
              onClick={() => setSelected(card)}
            >
              <TarotCardComponent
                card={{ ...card, reversed: false }}
                isRevealed={true}
                size="sm"
              />
            </motion.div>
          ))}
        </div>

        {/* 详情弹窗 */}
        {selected && (
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={e => e.stopPropagation()}
              className="bg-[#150d2e] border border-purple-800/60 rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-start gap-5">
                <div className="shrink-0">
                  <TarotCardComponent
                    card={{ ...selected, reversed: false }}
                    isRevealed={true}
                    size="md"
                    showName={false}
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-serif text-gold-300 mb-1">{selected.name}</h2>
                  <p className="text-purple-400 text-sm mb-4">{selected.nameEn}</p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-purple-300 text-xs font-semibold uppercase tracking-wide mb-1">描述</h4>
                      <p className="text-purple-200 text-sm leading-relaxed">{selected.description}</p>
                    </div>
                    <div>
                      <h4 className="text-purple-300 text-xs font-semibold uppercase tracking-wide mb-1">正位牌义</h4>
                      <p className="text-purple-200 text-sm">{selected.uprightMeaning}</p>
                    </div>
                    <div>
                      <h4 className="text-purple-300 text-xs font-semibold uppercase tracking-wide mb-1">逆位牌义</h4>
                      <p className="text-purple-200 text-sm">{selected.reversedMeaning}</p>
                    </div>
                    <div>
                      <h4 className="text-purple-300 text-xs font-semibold uppercase tracking-wide mb-2">关键词</h4>
                      <div className="flex flex-wrap gap-1">
                        {selected.keywords.map(kw => (
                          <span key={kw} className="text-xs bg-purple-900/60 text-purple-300 px-2 py-1 rounded-full">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="mt-5 w-full py-2 border border-purple-700 hover:border-purple-500 text-purple-400 hover:text-purple-200 rounded-lg text-sm transition-colors"
              >
                关闭
              </button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

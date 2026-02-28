'use client'

import { useState, useCallback, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { drawRandomCards, TarotCard } from '@/lib/tarot-data'
import { TarotCardComponent } from '@/components/tarot/TarotCard'
import { supabase } from '@/lib/supabase'

type DrawnCard = TarotCard & { reversed: boolean }

const SPREAD_CONFIGS = {
  1: { name: '单张占卜', positions: ['当前指引'] },
  3: { name: '三牌阵', positions: ['过去', '现在', '未来'] },
  10: { name: '凯尔特十字', positions: ['现状', '挑战', '潜意识', '过去', '可能性', '近未来', '自我态度', '外部影响', '希望与恐惧', '最终结果'] },
}

function ReadingContent() {
  const searchParams = useSearchParams()
  const spreadCount = Number(searchParams.get('spread') ?? 1) as 1 | 3 | 10
  const spreadConfig = SPREAD_CONFIGS[spreadCount] ?? SPREAD_CONFIGS[1]

  const [phase, setPhase] = useState<'question' | 'shuffle' | 'draw' | 'reveal'>('question')
  const [question, setQuestion] = useState('')
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([])
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(new Set())
  const [selectedCard, setSelectedCard] = useState<number | null>(null)
  const [saved, setSaved] = useState(false)
  const savingRef = useRef(false)

  const handleShuffle = () => {
    const cards = drawRandomCards(spreadCount)
    setDrawnCards(cards)
    setPhase('draw')
  }

  const saveReading = async (cards: DrawnCard[]) => {
    if (savingRef.current) return
    savingRef.current = true
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { savingRef.current = false; return }
      await supabase.from('readings').insert({
        user_id: user.id,
        spread_type: String(spreadCount),
        cards: cards.map(c => ({ id: c.id, reversed: c.reversed })),
        question: question || null,
      })
      setSaved(true)
    } catch (e) {
      console.error('saveReading error:', e)
      savingRef.current = false
    }
  }

  const handleRevealCard = useCallback((index: number) => {
    setRevealedIndices(prev => {
      const next = new Set([...prev, index])
      if (next.size === drawnCards.length && !saved) {
        saveReading(drawnCards)
      }
      return next
    })
    setSelectedCard(index)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawnCards, saved])

  const handleRevealAll = () => {
    const all = new Set(drawnCards.map((_, i) => i))
    setRevealedIndices(all)
    if (!saved) saveReading(drawnCards)
  }

  const handleReset = () => {
    setPhase('question')
    setQuestion('')
    setDrawnCards([])
    setRevealedIndices(new Set())
    setSelectedCard(null)
    setSaved(false)
    savingRef.current = false
  }

  const selectedCardData = selectedCard !== null ? drawnCards[selectedCard] : null

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* 标题 */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif shimmer-text mb-2">{spreadConfig.name}</h1>
          <p className="text-purple-400">{spreadCount} 张牌 · 正逆位随机</p>
        </div>

        <AnimatePresence mode="wait">
          {/* 阶段1: 提问 */}
          {phase === 'question' && (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-xl mx-auto text-center"
            >
              <div className="text-6xl mb-6 animate-float">🔮</div>
              <h2 className="text-xl text-purple-200 mb-6">在心中默想你的问题</h2>
              <textarea
                value={question}
                onChange={e => setQuestion(e.target.value)}
                placeholder="输入你想询问的问题（可选）..."
                rows={3}
                className="w-full bg-purple-950/40 border border-purple-800/60 rounded-xl px-4 py-3 text-purple-100 placeholder-purple-600 resize-none focus:outline-none focus:border-purple-500 mb-6"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPhase('shuffle')}
                className="px-8 py-4 bg-purple-700 hover:bg-purple-600 text-white rounded-xl font-medium text-lg transition-colors"
              >
                ✨ 开始洗牌
              </motion.button>
            </motion.div>
          )}

          {/* 阶段2: 洗牌 */}
          {phase === 'shuffle' && (
            <motion.div
              key="shuffle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <p className="text-purple-300 mb-8">保持专注，感受宇宙的能量流动...</p>
              <div className="flex justify-center mb-10">
                <motion.div
                  className="relative"
                  animate={{ rotateY: [0, 360] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                >
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-28 h-44 rounded-xl border-2 border-purple-700/60 bg-gradient-to-br from-purple-950 to-indigo-950"
                      style={{ transform: `translateX(${i * 4}px) translateY(${i * 2}px) rotate(${i * 2}deg)` }}
                    />
                  ))}
                  <div className="relative w-28 h-44 rounded-xl border-2 border-purple-600/80 bg-gradient-to-br from-purple-950 to-indigo-950 flex items-center justify-center">
                    <span className="text-3xl">🔮</span>
                  </div>
                </motion.div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShuffle}
                className="px-8 py-4 bg-purple-700 hover:bg-purple-600 text-white rounded-xl font-medium text-lg transition-colors"
              >
                🃏 抽牌
              </motion.button>
            </motion.div>
          )}

          {/* 阶段3: 抽牌/揭示 */}
          {(phase === 'draw' || phase === 'reveal') && (
            <motion.div
              key="draw"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              {question && (
                <div className="text-center">
                  <p className="text-purple-400 text-sm">你的问题：</p>
                  <p className="text-purple-200 italic">"{question}"</p>
                </div>
              )}

              {/* 卡牌展示区 */}
              <div className={`flex flex-wrap justify-center gap-4 ${spreadCount === 10 ? 'max-w-3xl mx-auto' : ''}`}>
                {drawnCards.map((card, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <p className="text-purple-500 text-xs">{spreadConfig.positions[i]}</p>
                    <TarotCardComponent
                      card={card}
                      isRevealed={revealedIndices.has(i)}
                      onClick={() => handleRevealCard(i)}
                      size={spreadCount === 10 ? 'sm' : spreadCount === 3 ? 'md' : 'lg'}
                    />
                  </motion.div>
                ))}
              </div>

              {/* 操作按钮 */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex justify-center gap-4">
                  {revealedIndices.size < drawnCards.length && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleRevealAll}
                      className="px-6 py-2 bg-indigo-800 hover:bg-indigo-700 text-white rounded-lg text-sm transition-colors"
                    >
                      全部翻开
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleReset}
                    className="px-6 py-2 border border-purple-700 hover:border-purple-500 text-purple-300 hover:text-purple-100 rounded-lg text-sm transition-colors"
                  >
                    重新占卜
                  </motion.button>
                </div>
                <AnimatePresence>
                  {saved && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-green-400/80 text-xs"
                    >
                      ✓ 已保存到历史记录
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* 选中牌的详情 */}
              <AnimatePresence>
                {selectedCardData && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="max-w-2xl mx-auto p-6 rounded-2xl border border-purple-800/50 bg-purple-950/60 backdrop-blur-sm"
                  >
                    <div className="flex items-start gap-4">
                      <div className="shrink-0">
                        <TarotCardComponent
                          card={selectedCardData}
                          isRevealed={true}
                          size="sm"
                          showName={false}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl font-serif text-gold-300">{selectedCardData.name}</h3>
                          {selectedCardData.reversed && (
                            <span className="text-xs bg-red-900/50 text-red-300 px-2 py-0.5 rounded-full">逆位</span>
                          )}
                        </div>
                        <p className="text-purple-400 text-xs mb-3">{selectedCardData.nameEn}</p>

                        <div className="space-y-3">
                          <div>
                            <p className="text-purple-300 text-xs font-medium mb-1">
                              {selectedCardData.reversed ? '逆位牌义' : '正位牌义'}
                            </p>
                            <p className="text-purple-200 text-sm leading-relaxed">
                              {selectedCardData.reversed
                                ? selectedCardData.reversedMeaning
                                : selectedCardData.uprightMeaning}
                            </p>
                          </div>
                          <div>
                            <p className="text-purple-300 text-xs font-medium mb-1">牌面描述</p>
                            <p className="text-purple-400 text-sm leading-relaxed">{selectedCardData.description}</p>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {selectedCardData.keywords.map(kw => (
                              <span key={kw} className="text-xs bg-purple-900/50 text-purple-300 px-2 py-0.5 rounded-full">
                                {kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function ReadingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-purple-400">加载中...</div>}>
      <ReadingContent />
    </Suspense>
  )
}

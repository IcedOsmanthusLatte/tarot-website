'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { getCardById } from '@/lib/tarot-data'

interface Reading {
  id: string
  spread_type: string
  cards: Array<{ id: number; reversed: boolean }>
  question: string | null
  created_at: string
}

const SPREAD_NAMES: Record<string, string> = {
  '1': '单张占卜',
  '3': '三牌阵',
  '10': '凯尔特十字',
}

export default function HistoryPage() {
  const [readings, setReadings] = useState<Reading[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<{ email?: string } | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        setUser(user)

        if (user) {
          const { data } = await supabase
            .from('readings')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(50)
          setReadings(data ?? [])
        }
      } catch (e) {
        console.error('fetchData error:', e)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleDelete = async (id: string) => {
    await supabase.from('readings').delete().eq('id', id)
    setReadings(prev => prev.filter(r => r.id !== id))
  }

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleString('zh-CN', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-purple-400 text-lg">加载中...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="text-2xl font-serif text-purple-100 mb-3">需要登录</h2>
          <p className="text-purple-400 mb-8">登录后即可查看你的占卜历史记录</p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/login">
              <button className="px-6 py-3 bg-purple-700 hover:bg-purple-600 text-white rounded-lg transition-colors">
                登录
              </button>
            </Link>
            <Link href="/auth/register">
              <button className="px-6 py-3 border border-purple-700 hover:border-purple-500 text-purple-300 hover:text-purple-100 rounded-lg transition-colors">
                注册
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif shimmer-text mb-2">占卜历史</h1>
          <p className="text-purple-400">{user.email}</p>
        </div>

        {readings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🃏</div>
            <p className="text-purple-400 text-lg mb-6">还没有占卜记录</p>
            <Link href="/reading">
              <button className="px-6 py-3 bg-purple-700 hover:bg-purple-600 text-white rounded-lg transition-colors">
                开始第一次占卜
              </button>
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <p className="text-purple-500 text-sm">共 {readings.length} 次占卜记录</p>
            {readings.map((reading, i) => {
              const cardObjects = reading.cards.map(c => ({
                card: getCardById(c.id),
                reversed: c.reversed,
              })).filter(c => c.card)

              return (
                <motion.div
                  key={reading.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-5 rounded-xl border border-purple-800/50 bg-purple-950/30 hover:bg-purple-950/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs bg-purple-900/60 text-purple-300 px-2 py-1 rounded-full">
                          {SPREAD_NAMES[reading.spread_type] ?? reading.spread_type}
                        </span>
                        <span className="text-purple-500 text-xs">{formatDate(reading.created_at)}</span>
                      </div>

                      {reading.question && (
                        <p className="text-purple-200 text-sm italic mb-3">"{reading.question}"</p>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {cardObjects.map(({ card, reversed }, idx) => (
                          <span
                            key={idx}
                            className={`text-xs px-2 py-1 rounded-full ${
                              reversed
                                ? 'bg-red-900/30 text-red-300 border border-red-800/30'
                                : 'bg-purple-900/40 text-purple-300 border border-purple-800/30'
                            }`}
                          >
                            {card!.name} {reversed ? '逆' : '正'}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleDelete(reading.id)}
                      className="text-purple-600 hover:text-red-400 text-xs transition-colors shrink-0 mt-1"
                    >
                      删除
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

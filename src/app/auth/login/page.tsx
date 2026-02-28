'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
    } else {
      router.push('/')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🔮</div>
          <h1 className="text-2xl font-serif text-purple-100">欢迎回来</h1>
          <p className="text-purple-400 mt-1">登录以查看你的占卜历史</p>
        </div>

        <div className="bg-purple-950/40 border border-purple-800/50 rounded-2xl p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-purple-300 text-sm mb-2">邮箱地址</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full bg-black/30 border border-purple-800/60 rounded-lg px-4 py-3 text-purple-100 placeholder-purple-600 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-purple-300 text-sm mb-2">密码</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full bg-black/30 border border-purple-800/60 rounded-lg px-4 py-3 text-purple-100 placeholder-purple-600 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="text-red-400 text-sm bg-red-900/20 border border-red-800/40 rounded-lg px-4 py-3">
                {error}
              </div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-purple-700 hover:bg-purple-600 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
            >
              {loading ? '登录中...' : '登录'}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-purple-400 text-sm">
              还没有账户？{' '}
              <Link href="/auth/register" className="text-purple-300 hover:text-purple-100 underline transition-colors">
                立即注册
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/reading" className="text-purple-500 hover:text-purple-300 text-sm transition-colors">
            不登录，直接占卜 →
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

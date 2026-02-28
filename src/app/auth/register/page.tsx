'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirm) {
      setError('两次密码输入不一致')
      return
    }
    if (password.length < 6) {
      setError('密码至少需要6位')
      return
    }
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
    }
    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="text-6xl mb-6">✉️</div>
          <h2 className="text-2xl font-serif text-purple-100 mb-3">验证邮件已发送</h2>
          <p className="text-purple-400 mb-8">请检查你的邮箱并点击验证链接以激活账户</p>
          <Link href="/auth/login">
            <button className="px-6 py-3 bg-purple-700 hover:bg-purple-600 text-white rounded-lg transition-colors">
              前往登录
            </button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🌟</div>
          <h1 className="text-2xl font-serif text-purple-100">创建账户</h1>
          <p className="text-purple-400 mt-1">开始你的塔罗探索之旅</p>
        </div>

        <div className="bg-purple-950/40 border border-purple-800/50 rounded-2xl p-8">
          <form onSubmit={handleRegister} className="space-y-5">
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
                placeholder="至少6位"
              />
            </div>
            <div>
              <label className="block text-purple-300 text-sm mb-2">确认密码</label>
              <input
                type="password"
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                required
                className="w-full bg-black/30 border border-purple-800/60 rounded-lg px-4 py-3 text-purple-100 placeholder-purple-600 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="再次输入密码"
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
              {loading ? '注册中...' : '创建账户'}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-purple-400 text-sm">
              已有账户？{' '}
              <Link href="/auth/login" className="text-purple-300 hover:text-purple-100 underline transition-colors">
                立即登录
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

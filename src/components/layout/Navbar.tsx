'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { supabase } from '@/lib/supabase'

const navLinks = [
  { href: '/', label: '首页' },
  { href: '/reading', label: '开始占卜' },
  { href: '/cards', label: '牌义百科' },
  { href: '/history', label: '历史记录' },
]

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUserEmail(user?.email ?? null)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    setMenuOpen(false)
  }

  return (
    <nav className="border-b border-purple-900/40 backdrop-blur-sm bg-black/20 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🔮</span>
          <span className="font-serif text-lg font-bold shimmer-text">塔罗占卜</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                pathname === link.href
                  ? 'bg-purple-800/60 text-purple-100'
                  : 'text-purple-300 hover:text-purple-100 hover:bg-purple-900/40'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-2">
          {userEmail ? (
            <>
              <span className="text-purple-400 text-xs truncate max-w-32" title={userEmail}>{userEmail}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm text-purple-300 hover:text-red-300 transition-colors"
              >
                退出
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="px-4 py-2 text-sm text-purple-300 hover:text-purple-100 transition-colors"
              >
                登录
              </Link>
              <Link
                href="/auth/register"
                className="px-4 py-2 text-sm bg-purple-700 hover:bg-purple-600 text-white rounded-lg transition-colors"
              >
                注册
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-purple-300 hover:text-purple-100 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span className={cn('block h-0.5 bg-current transition-all', menuOpen && 'rotate-45 translate-y-1.5')} />
            <span className={cn('block h-0.5 bg-current transition-all', menuOpen && 'opacity-0')} />
            <span className={cn('block h-0.5 bg-current transition-all', menuOpen && '-rotate-45 -translate-y-1.5')} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-purple-900/40 bg-black/40 backdrop-blur-sm px-4 py-3 flex flex-col gap-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                pathname === link.href
                  ? 'bg-purple-800/60 text-purple-100'
                  : 'text-purple-300 hover:text-purple-100 hover:bg-purple-900/40'
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-2 mt-2 pt-2 border-t border-purple-900/40">
            {userEmail ? (
              <button
                onClick={handleLogout}
                className="flex-1 text-center px-4 py-2 text-sm text-purple-300 hover:text-red-300 transition-colors"
              >
                退出登录
              </button>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setMenuOpen(false)}
                  className="flex-1 text-center px-4 py-2 text-sm text-purple-300 hover:text-purple-100 transition-colors">
                  登录
                </Link>
                <Link href="/auth/register" onClick={() => setMenuOpen(false)}
                  className="flex-1 text-center px-4 py-2 text-sm bg-purple-700 hover:bg-purple-600 text-white rounded-lg transition-colors">
                  注册
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

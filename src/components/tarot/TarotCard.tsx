'use client'

import { motion } from 'framer-motion'
import { TarotCard as TarotCardType } from '@/lib/tarot-data'
import { cn } from '@/lib/utils'

interface TarotCardProps {
  card: TarotCardType & { reversed: boolean }
  isRevealed?: boolean
  onClick?: () => void
  size?: 'sm' | 'md' | 'lg'
  showName?: boolean
}

const sizeMap = {
  sm: 'w-20 h-32',
  md: 'w-28 h-44',
  lg: 'w-36 h-56',
}

export function TarotCardComponent({
  card,
  isRevealed = false,
  onClick,
  size = 'md',
  showName = true,
}: TarotCardProps) {
  return (
    <motion.div
      className={cn('cursor-pointer perspective-1000', sizeMap[size])}
      onClick={onClick}
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.97 }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isRevealed ? 0 : 180 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        {/* 正面 */}
        <div
          className={cn(
            'absolute inset-0 rounded-xl overflow-hidden backface-hidden',
            'bg-gradient-to-b from-purple-900 to-indigo-950',
            'border-2 border-gold-400/60 shadow-lg card-glow',
            card.reversed && 'rotate-180'
          )}
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* 卡牌图案区域 */}
          <div className="w-full h-3/4 bg-gradient-to-br from-indigo-900/80 to-purple-950/80 flex items-center justify-center relative overflow-hidden">
            {/* 神秘符号背景 */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl">✦</div>
            </div>
            {/* 主图案 - 用 emoji 占位，实际应替换为真实图片 */}
            <span className={cn('relative z-10', size === 'lg' ? 'text-5xl' : size === 'md' ? 'text-4xl' : 'text-2xl')}>
              {getCardEmoji(card)}
            </span>
          </div>
          {/* 卡牌名称 */}
          {showName && (
            <div className="h-1/4 flex flex-col items-center justify-center px-1 bg-black/30">
              <p className={cn('font-serif text-gold-300 text-center font-medium leading-tight',
                size === 'lg' ? 'text-sm' : 'text-xs')}>
                {card.name}
              </p>
              {card.reversed && (
                <p className="text-red-400 text-[10px] mt-0.5">逆位</p>
              )}
            </div>
          )}
        </div>

        {/* 背面 */}
        <div
          className={cn(
            'absolute inset-0 rounded-xl overflow-hidden backface-hidden',
            'bg-gradient-to-br from-purple-950 to-indigo-950',
            'border-2 border-purple-700/60 shadow-lg'
          )}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-4xl opacity-60">🔮</div>
            {/* 装饰图案 */}
            <div className="absolute inset-3 border border-purple-700/40 rounded-lg" />
            <div className="absolute inset-5 border border-purple-700/20 rounded-lg" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function getCardEmoji(card: TarotCardType): string {
  if (card.arcana === 'major') {
    const majorEmojis: Record<number, string> = {
      0: '🤹', 1: '🎩', 2: '🌙', 3: '👑', 4: '⚔️',
      5: '📿', 6: '💞', 7: '🏇', 8: '🦁', 9: '🏔️',
      10: '☸️', 11: '⚖️', 12: '🙃', 13: '💀', 14: '⚗️',
      15: '😈', 16: '⚡', 17: '⭐', 18: '🌕', 19: '☀️',
      20: '📯', 21: '🌍',
    }
    return majorEmojis[card.number ?? 0] ?? '✨'
  }
  const suitEmojis: Record<string, string> = {
    wands: '🔥', cups: '💧', swords: '⚔️', pentacles: '🪙',
  }
  return suitEmojis[card.suit ?? 'wands'] ?? '✨'
}

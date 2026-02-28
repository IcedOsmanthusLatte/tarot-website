-- 塔罗牌占卜网站 Supabase 数据库初始化 SQL
-- 在 Supabase 控制台 > SQL Editor 中运行此文件

-- 1. 创建占卜记录表
CREATE TABLE IF NOT EXISTS public.readings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  spread_type TEXT NOT NULL,
  cards JSONB NOT NULL,
  question TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. 启用行级安全策略 (RLS)
ALTER TABLE public.readings ENABLE ROW LEVEL SECURITY;

-- 3. 策略：用户只能读取自己的记录
CREATE POLICY "users_read_own_readings"
  ON public.readings FOR SELECT
  USING (auth.uid() = user_id);

-- 4. 策略：用户只能插入自己的记录
CREATE POLICY "users_insert_own_readings"
  ON public.readings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 5. 策略：用户只能删除自己的记录
CREATE POLICY "users_delete_own_readings"
  ON public.readings FOR DELETE
  USING (auth.uid() = user_id);

-- 6. 创建索引提升查询性能
CREATE INDEX IF NOT EXISTS readings_user_id_idx ON public.readings(user_id);
CREATE INDEX IF NOT EXISTS readings_created_at_idx ON public.readings(created_at DESC);

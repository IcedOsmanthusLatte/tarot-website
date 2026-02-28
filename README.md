# 🔮 塔罗占卜网站

基于 Next.js + Supabase 构建的全功能塔罗牌占卜网站。

## 功能特性

- 78 张完整塔罗牌数据（大小阿卡纳，含正逆位解读）
- 多种牌阵：单张、三牌阵、凯尔特十字
- 3D 翻牌动画效果
- 用户注册 / 登录（Supabase Auth）
- 占卜记录自动保存，历史记录查询
- 牌义百科（搜索 + 筛选）
- 神秘星空深色主题

## 技术栈

- **框架**：Next.js 16 (App Router)
- **样式**：TailwindCSS
- **动画**：Framer Motion
- **数据库**：Supabase (PostgreSQL)
- **认证**：Supabase Auth

---

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 Supabase

#### 第一步：创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com) 并注册账号
2. 点击 **New Project**，填写项目名称和数据库密码
3. 等待项目初始化完成（约 1-2 分钟）

#### 第二步：初始化数据库

1. 在 Supabase 控制台左侧点击 **SQL Editor**
2. 点击 **New query**
3. 复制 `supabase-setup.sql` 文件内容并粘贴执行
4. 点击 **Run** 运行

#### 第三步：获取 API 密钥

1. 在 Supabase 控制台左侧点击 **Settings → API**
2. 复制以下两个值：
   - **Project URL**（形如 `https://xxxxxxxxxxxx.supabase.co`）
   - **anon public** key（以 `eyJ` 开头的长字符串）

#### 第四步：配置环境变量

编辑项目根目录下的 `.env.local` 文件，取消注释并填入真实值：

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

---

## 项目结构

```
src/
├── app/
│   ├── layout.tsx              # 全局布局
│   ├── page.tsx                # 首页
│   ├── reading/page.tsx        # 占卜页（核心功能）
│   ├── cards/page.tsx          # 牌义百科
│   ├── history/page.tsx        # 历史记录
│   └── auth/
│       ├── login/page.tsx      # 登录
│       └── register/page.tsx   # 注册
├── components/
│   ├── layout/Navbar.tsx       # 导航栏
│   ├── tarot/TarotCard.tsx     # 塔罗牌组件（3D翻转动画）
│   └── ui/StarBackground.tsx   # 星空背景
└── lib/
    ├── tarot-data.ts           # 78张牌完整数据
    ├── supabase.ts             # Supabase 客户端
    └── utils.ts                # 工具函数
```

## 数据库结构

```sql
-- readings 表：存储每次占卜记录
id          UUID        主键
user_id     UUID        关联用户（auth.users）
spread_type TEXT        牌阵类型（1/3/10）
cards       JSONB       抽到的牌 [{id, reversed}, ...]
question    TEXT        用户的问题（可选）
created_at  TIMESTAMPTZ 创建时间
```

## 部署到 Vercel

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel

# 在 Vercel 控制台添加环境变量：
# NEXT_PUBLIC_SUPABASE_URL
# NEXT_PUBLIC_SUPABASE_ANON_KEY
```

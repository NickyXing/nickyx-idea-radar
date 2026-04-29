# NickyX 出海选题雷达

一个面向 AI 出海、独立开发者、SEO/GEO、工具站玩家的小工具。输入一个方向，比如 `PDF tools`、`AI image`、`pet tools`、`resume`、`travel`，自动生成 10 个适合个人开发者做的英文出海网站选题，并附带 SEO 标题、变现方式、建站难度、推荐指数、第一版功能清单和可写文章方向。

## 技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS
- Next.js API Route
- OpenAI Chat Completions 兼容接口
- 可直接部署到 Vercel

## 项目结构

```bash
nickyx-idea-radar/
├─ app/
│  ├─ page.tsx
│  ├─ layout.tsx
│  ├─ globals.css
│  └─ api/
│     └─ generate/
│        └─ route.ts
├─ components/
│  └─ IdeaCard.tsx
├─ lib/
│  ├─ prompt.ts
│  └─ types.ts
├─ .env.example
├─ package.json
├─ tailwind.config.ts
├─ tsconfig.json
├─ next.config.js
└─ README.md
```

## 1. 安装依赖

```bash
npm install
```

## 2. 配置 `.env.local`

在项目根目录创建 `.env.local`：

```bash
AI_BASE_URL=https://api.nickyx.com
AI_API_KEY=sk-your-key
AI_MODEL=gpt-5.1-codex
```

### 环境变量说明

- `AI_BASE_URL`：你的 AI 服务根地址
- `AI_API_KEY`：接口密钥
- `AI_MODEL`：模型名，可选，不填则默认 `gpt-4o-mini`

## 3. 本地运行

```bash
npm run dev
```

打开：

```bash
http://localhost:3000
```

## 4. 部署到 Vercel

1. 把项目推到 GitHub
2. 在 Vercel 导入仓库
3. 在 Vercel 项目设置中配置环境变量：
   - `AI_BASE_URL`
   - `AI_API_KEY`
   - `AI_MODEL`
4. 点击 Deploy

## 5. API 说明

### `POST /api/generate`

请求体：

```json
{
  "keyword": "PDF tools"
}
```

成功返回：

```json
{
  "keyword": "PDF tools",
  "ideas": [
    {
      "name": "Website Idea Name",
      "domainIdea": "domain direction",
      "targetUsers": "target users",
      "type": "AI Tool",
      "score": 85,
      "difficulty": "中",
      "monetization": ["AdSense", "Affiliate", "Subscription"],
      "reason": "why this idea is recommended",
      "firstVersionFeatures": ["Feature 1", "Feature 2", "Feature 3"],
      "seo": {
        "title": "Homepage Title",
        "description": "Meta Description",
        "h1": "Homepage H1"
      },
      "articles": ["Article 1", "Article 2", "Article 3", "Article 4", "Article 5"]
    }
  ]
}
```

失败返回：

```json
{
  "error": "错误原因"
}
```

## 6. 功能特性

- 深色背景 + 卡片式布局
- 输入关键词生成 10 个英文出海网站选题
- 支持 loading 状态
- 支持错误提示
- 支持示例方向一键填充
- 结果卡片展示推荐指数、网站类型、目标用户、域名方向、变现方式、MVP 功能、SEO 信息、文章选题
- 支持复制 Markdown 报告

## 7. 运行建议

- 推荐 Node.js 18+
- 如果你的 AI 服务返回内容偶尔带有 ```json 代码块，后端已自动清理
- 如果 AI 返回不是合法 JSON，接口会直接报错，方便你排查 prompt 或模型输出稳定性

export function buildIdeaPrompt(keyword: string) {
  return `你是一个擅长 AI 出海网站、SEO、GEO、AdSense、Affiliate、SaaS 和工具站变现的独立开发顾问。

用户输入的方向是：${keyword}

请生成 10 个适合个人开发者做的英文出海网站选题。

你要优先找：
1. 适合个人开发者做的工具站
2. 搜索意图明确的长尾词
3. 可以快速做 MVP 的小功能
4. 有 AdSense、Affiliate、Subscription 或模板售卖变现空间
5. 不依赖复杂供应链
6. 不需要大量人工运营
7. 最好能靠 SEO 长期吃流量
8. 适合英文站、小语种站、AI Wrapper、Calculator、Generator、Directory、Template 这些形态

不要推荐：
1. 纯 App 项目
2. 重社交项目
3. 需要大量版权内容的项目
4. 医疗、法律、金融强合规项目
5. 竞争极高的泛 AI Chatbot
6. 需要线下资源的项目
7. 过于宽泛的大平台项目

每个选题都要包含：
1. name：英文网站选题名称
2. domainIdea：建议域名方向
3. targetUsers：目标用户
4. type：网站类型，比如 AI Tool、Calculator、Generator、Directory、Template Site、Content Tool
5. score：推荐指数，0 到 100
6. difficulty：建站难度，只能是 低、中、高
7. monetization：变现方式数组
8. reason：为什么推荐这个选题
9. firstVersionFeatures：第一版最小可行功能清单
10. seo.title：首页 Title
11. seo.description：Meta Description
12. seo.h1：首页 H1
13. articles：5 个适合写的英文 SEO 文章标题

请严格返回 JSON。
不要返回 Markdown。
不要返回代码块。
不要解释。
不要在 JSON 前后添加任何文字。

JSON 格式如下：
{
 "keyword": "${keyword}",
 "ideas": [
 {
 "name": "AI Resume Builder for Nurses",
 "domainIdea": "nursingresumebuilder.com or ai-nursing-resume.com",
 "targetUsers": "Nurses, nursing students, and healthcare job seekers",
 "type": "AI Tool",
 "score": 86,
 "difficulty": "中",
 "monetization": ["Subscription", "Template Sales", "AdSense"],
 "reason": "Nursing resumes have clear search intent, stable demand, and users are willing to pay for job-related tools.",
 "firstVersionFeatures": [
 "Input work experience and education",
 "Choose a resume template",
 "Generate a professional nursing resume",
 "Export to PDF"
 ],
 "seo": {
 "title": "AI Resume Builder for Nurses | Create a Professional Nursing Resume",
 "description": "Create a professional nursing resume in minutes with an AI-powered resume builder designed for nurses and healthcare job seekers.",
 "h1": "AI Resume Builder for Nurses"
 },
 "articles": [
 "How to Write a Nursing Resume with No Experience",
 "Best Nursing Resume Examples for 2026",
 "Nursing Resume Skills Every Employer Looks For",
 "How to Write a New Grad Nurse Resume",
 "Nursing Resume Template: What to Include"
 ]
 }
 ]
}`;
}

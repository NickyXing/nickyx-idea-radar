'use client';

import { useMemo, useState } from 'react';
import IdeaCard from '@/components/IdeaCard';
import { GenerateIdeasResponse, Idea } from '@/lib/types';

const EXAMPLES = ['PDF tools', 'AI image', 'Pet tools', 'Resume'];

function buildMarkdownReport(keyword: string, ideas: Idea[]) {
  const lines: string[] = [`# NickyX 出海选题雷达`, '', `关键词：${keyword}`, ''];

  ideas.forEach((idea, index) => {
    lines.push(`## ${index + 1}. ${idea.name}`);
    lines.push(`- Score: ${idea.score}`);
    lines.push(`- Type: ${idea.type}`);
    lines.push(`- Target Users: ${idea.targetUsers}`);
    lines.push(`- Difficulty: ${idea.difficulty}`);
    lines.push(`- Domain Idea: ${idea.domainIdea}`);
    lines.push(`- Monetization: ${idea.monetization.join(', ')}`);
    lines.push(`- Reason: ${idea.reason}`);
    lines.push(`- First Version Features:`);
    idea.firstVersionFeatures.forEach((feature) => lines.push(`  - ${feature}`));
    lines.push(`- SEO Title: ${idea.seo.title}`);
    lines.push(`- SEO Description: ${idea.seo.description}`);
    lines.push(`- SEO H1: ${idea.seo.h1}`);
    lines.push(`- Articles:`);
    idea.articles.forEach((article) => lines.push(`  - ${article}`));
    lines.push('');
  });

  return lines.join('\n');
}

export default function HomePage() {
  const [keyword, setKeyword] = useState('');
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [resultKeyword, setResultKeyword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const hasResult = ideas.length > 0;

  const reportMarkdown = useMemo(() => {
    if (!hasResult) return '';
    return buildMarkdownReport(resultKeyword, ideas);
  }, [hasResult, ideas, resultKeyword]);

  const handleGenerate = async () => {
    const trimmed = keyword.trim();
    if (!trimmed) {
      setError('请输入一个方向再生成。');
      return;
    }

    setLoading(true);
    setError('');
    setCopied(false);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ keyword: trimmed }),
      });

      const data = (await response.json()) as GenerateIdeasResponse & { error?: string };

      if (!response.ok) {
        throw new Error(data.error || '生成失败，请稍后再试。');
      }

      setIdeas(data.ideas || []);
      setResultKeyword(data.keyword || trimmed);
    } catch (err) {
      const message = err instanceof Error ? err.message : '生成失败，请稍后再试。';
      setIdeas([]);
      setResultKeyword('');
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!reportMarkdown) return;
    await navigator.clipboard.writeText(reportMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-border bg-surface/70 p-6 shadow-glow backdrop-blur sm:p-10">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-200">
            AI 出海选题生成器
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            NickyX 出海选题雷达
          </h1>
          <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
            输入一个方向，自动生成 10 个适合个人开发者做的英文出海网站选题，附带 SEO、变现方式、功能清单和文章方向。
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !loading) {
                  void handleGenerate();
                }
              }}
              placeholder="比如：PDF tools、AI image、pet tools、resume、travel"
              className="h-14 flex-1 rounded-2xl border border-border bg-slate-950/70 px-5 text-base text-white outline-none transition focus:border-violet-400"
            />
            <button
              type="button"
              onClick={() => void handleGenerate()}
              disabled={loading}
              className="h-14 rounded-2xl bg-primary px-8 text-base font-semibold text-white transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? '生成中...' : '生成选题'}
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setKeyword(example)}
                className="rounded-full border border-border bg-slate-900/60 px-4 py-2 text-sm text-slate-200 transition hover:border-violet-400 hover:text-white"
              >
                {example}
              </button>
            ))}
          </div>

          {error ? <p className="mt-5 text-sm text-rose-300">{error}</p> : null}
        </div>
      </section>

      {hasResult ? (
        <section className="mt-10">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">生成结果</h2>
              <p className="mt-1 text-sm text-slate-400">关键词：{resultKeyword}</p>
            </div>

            <button
              type="button"
              onClick={() => void handleCopy()}
              className="rounded-xl border border-border bg-slate-900/70 px-4 py-2 text-sm text-slate-200 transition hover:border-violet-400 hover:text-white"
            >
              {copied ? '已复制' : '复制报告'}
            </button>
          </div>

          <div className="grid gap-6">
            {ideas.map((idea, index) => (
              <IdeaCard key={`${idea.name}-${index}`} index={index} idea={idea} />
            ))}
          </div>
        </section>
      ) : null}

      <footer className="mt-12 pb-4 text-center text-sm text-slate-500">
        Built for indie hackers, AI builders, and global niche site creators.
      </footer>
    </main>
  );
}

import { Idea } from '@/lib/types';

type IdeaCardProps = {
  index: number;
  idea: Idea;
};

export default function IdeaCard({ index, idea }: IdeaCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-surface/80 p-6 shadow-glow backdrop-blur">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 font-semibold text-primary">
              {index + 1}
            </span>
            <span className="rounded-full border border-border px-3 py-1">{idea.type}</span>
            <span className="rounded-full border border-border px-3 py-1">难度：{idea.difficulty}</span>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-white">{idea.name}</h3>
            <p className="mt-2 text-sm text-slate-400">{idea.domainIdea}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-4 text-center">
          <div className="text-xs uppercase tracking-[0.2em] text-emerald-300">Score</div>
          <div className="mt-2 text-3xl font-bold text-emerald-400">{idea.score}</div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">目标用户</h4>
          <p className="mt-2 text-sm leading-7 text-slate-200">{idea.targetUsers}</p>
        </section>

        <section>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">推荐原因</h4>
          <p className="mt-2 text-sm leading-7 text-slate-200">{idea.reason}</p>
        </section>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">变现方式</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {idea.monetization.map((item) => (
            <span
              key={item}
              className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-sm text-violet-200"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">第一版功能</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            {idea.firstVersionFeatures.map((feature) => (
              <li key={feature} className="rounded-xl border border-border bg-slate-900/40 px-4 py-3">
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">SEO 首页信息</h4>
          <div className="mt-3 space-y-3 text-sm text-slate-200">
            <div className="rounded-xl border border-border bg-slate-900/40 px-4 py-3">
              <div className="text-xs text-slate-400">Title</div>
              <div className="mt-1">{idea.seo.title}</div>
            </div>
            <div className="rounded-xl border border-border bg-slate-900/40 px-4 py-3">
              <div className="text-xs text-slate-400">Description</div>
              <div className="mt-1">{idea.seo.description}</div>
            </div>
            <div className="rounded-xl border border-border bg-slate-900/40 px-4 py-3">
              <div className="text-xs text-slate-400">H1</div>
              <div className="mt-1">{idea.seo.h1}</div>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">可写文章</h4>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-200">
          {idea.articles.map((article) => (
            <li key={article}>{article}</li>
          ))}
        </ol>
      </div>
    </article>
  );
}

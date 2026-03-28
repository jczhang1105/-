import { TrendingUp, Lightbulb, Upload, Clipboard, FileText, Briefcase, History, ChevronRight, CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <main className="pt-24 px-6 max-w-4xl mx-auto space-y-8 pb-32">
      {/* Welcome Greeting */}
      <section className="space-y-1">
        <h1 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">你好, Alex</h1>
        <p className="text-on-surface-variant">您的简历管家已就绪。今天我们要优化哪份申请？</p>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Resume Health Card */}
        <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-8 flex items-center justify-between group hover:bg-surface-container-low transition-colors duration-300">
          <div className="space-y-4">
            <h2 className="text-sm font-label font-medium uppercase tracking-widest text-on-surface-variant">简历健康度</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-headline font-extrabold text-primary">85</span>
              <span className="text-xl font-headline font-bold text-outline">/100</span>
            </div>
            <p className="text-tertiary font-medium flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              比上周提升了 12%
            </p>
          </div>
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-surface-container" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
              <circle className="text-primary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="54.6" strokeWidth="8"></circle>
            </svg>
            <CheckCircle className="absolute text-primary w-10 h-10 fill-current" />
          </div>
        </div>

        {/* AI Tip Card */}
        <div className="md:col-span-4 bg-secondary-container rounded-xl p-6 text-on-secondary-container flex flex-col justify-between">
          <div className="space-y-3">
            <Lightbulb className="w-6 h-6 fill-current" />
            <h3 className="font-headline font-bold text-lg leading-tight">AI 建议</h3>
            <p className="text-sm opacity-90 leading-relaxed italic">"在工作经历部分尝试使用更多的主动动词（如：策划、领导、优化）来增强感染力。"</p>
          </div>
          <button className="mt-4 text-xs font-label uppercase tracking-tighter hover:underline text-left">查看更多建议</button>
        </div>

        {/* Quick Action Buttons */}
        <div className="md:col-span-12 grid grid-cols-2 gap-4">
          <button className="flex flex-col items-center justify-center gap-3 py-10 rounded-xl bg-primary-container/10 border border-primary/10 hover:bg-primary-container/20 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
              <Upload className="w-6 h-6" />
            </div>
            <span className="font-headline font-bold text-primary">上传简历</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-3 py-10 rounded-xl bg-tertiary-container/10 border border-tertiary/10 hover:bg-tertiary-container/20 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-full bg-tertiary/20 flex items-center justify-center text-tertiary group-active:scale-90 transition-transform">
              <Clipboard className="w-6 h-6" />
            </div>
            <span className="font-headline font-bold text-tertiary">粘贴职位描述</span>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="md:col-span-12 space-y-4">
          <div className="flex justify-between items-end px-2">
            <h2 className="text-xl font-headline font-bold text-on-surface">最近活动</h2>
            <button className="text-primary text-sm font-medium">查看全部</button>
          </div>
          <div className="space-y-3">
            {/* Activity Item 1 */}
            <div className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-xl hover:bg-surface-container transition-colors">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                <FileText className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-on-surface truncate">高级产品经理简历 - 字节跳动</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">3 小时前 • AI 优化已完成</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold uppercase tracking-widest">匹配度 92%</span>
            </div>
            {/* Activity Item 2 */}
            <div className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-xl hover:bg-surface-container transition-colors">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-on-surface truncate">全栈工程师 - 阿里巴巴</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">昨天 • 正在分析匹配度</p>
              </div>
              <div className="w-16 h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="bg-secondary h-full w-2/3"></div>
              </div>
            </div>
            {/* Activity Item 3 */}
            <div className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-xl hover:bg-surface-container transition-colors opacity-70">
              <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                <History className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-on-surface truncate">基础模板更新</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">2 天前 • 已同步至云端</p>
              </div>
              <ChevronRight className="w-5 h-5 text-outline" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

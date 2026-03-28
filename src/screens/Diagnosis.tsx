import { BarChart2, Bolt, TrendingUp, Calculator, Eye, Bot, PlusCircle, Sparkles } from 'lucide-react';

export default function Diagnosis() {
  return (
    <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto">
      {/* Top Section: Resume Preview */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:w-1/3 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl bg-surface-container-lowest rotate-[-2deg] hover:rotate-0 transition-transform duration-500 ring-1 ring-outline-variant/20">
            <img 
              alt="Resume Preview" 
              className="w-full h-full object-cover object-top" 
              src="https://picsum.photos/seed/resume/600/800"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-[10px] font-bold tracking-widest uppercase mb-4">
              <BarChart2 className="w-3.5 h-3.5 fill-current" />
              Analyzing Senior_Product_Designer_V2.pdf
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-on-surface mb-4">Resume Diagnosis</h1>
            <p className="text-on-surface-variant text-lg leading-relaxed max-w-lg">
              Our AI has scanned your profile against 500+ top-tier industry benchmarks. Here's how to elevate your impact.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content: AI Findings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category: Impact */}
        <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl border-l-4 border-primary">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                <Bolt className="w-7 h-7 fill-current" />
              </div>
              <div>
                <h2 className="font-headline font-bold text-xl text-on-surface">Impact Score</h2>
                <p className="text-sm text-on-surface-variant">Quantifiable achievements & outcome focus</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold font-headline text-primary">74<span className="text-sm font-medium text-outline">/100</span></span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-surface-container-low flex flex-col md:flex-row gap-4 items-start md:items-center">
              <div className="flex-1">
                <p className="text-[11px] font-bold text-outline uppercase tracking-wider mb-1">Issue</p>
                <p className="text-on-surface font-medium">Too much passive voice in the Experience section.</p>
              </div>
              <div className="hidden md:block w-px h-8 bg-outline-variant/30"></div>
              <div className="flex-1">
                <p className="text-[11px] font-bold text-tertiary uppercase tracking-wider mb-1">AI Suggestion</p>
                <p className="text-tertiary font-semibold flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Swap "Was responsible for" with "Spearheaded".
                </p>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-surface-container-low flex flex-col md:flex-row gap-4 items-start md:items-center">
              <div className="flex-1">
                <p className="text-[11px] font-bold text-outline uppercase tracking-wider mb-1">Issue</p>
                <p className="text-on-surface font-medium">Lack of quantifiable metrics in project descriptions.</p>
              </div>
              <div className="hidden md:block w-px h-8 bg-outline-variant/30"></div>
              <div className="flex-1">
                <p className="text-[11px] font-bold text-tertiary uppercase tracking-wider mb-1">AI Suggestion</p>
                <p className="text-tertiary font-semibold flex items-center gap-2">
                  <Calculator className="w-4 h-4" />
                  Add revenue or efficiency percentages to results.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Category: Readability */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
              <Eye className="w-6 h-6 fill-current" />
            </div>
            <h3 className="font-headline font-bold text-lg text-on-surface">Readability</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-surface-container p-4 rounded-lg">
              <p className="text-[10px] font-bold text-outline uppercase mb-1">Finding</p>
              <p className="text-on-surface text-sm mb-3">Bullet points are exceeding 3 lines on average.</p>
              <div className="flex items-center gap-2 text-primary font-bold text-xs">
                <Sparkles className="w-4 h-4" />
                Auto-shorten to max 2 lines
              </div>
            </div>
          </div>
        </div>

        {/* Category: ATS Optimization */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary">
              <Bot className="w-6 h-6 fill-current" />
            </div>
            <h3 className="font-headline font-bold text-lg text-on-surface">ATS Alignment</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-surface-container p-4 rounded-lg border-l-2 border-tertiary">
              <p className="text-[10px] font-bold text-tertiary uppercase mb-1">Optimization</p>
              <p className="text-on-surface text-sm mb-3">Critical keywords missing: "Cross-functional leadership".</p>
              <div className="flex items-center gap-2 text-tertiary font-bold text-xs">
                <PlusCircle className="w-4 h-4" />
                Inject into Executive Summary
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insight Chip */}
      <div className="mt-12 flex justify-center">
        <div className="bg-white/40 backdrop-blur-md border border-outline-variant/20 rounded-2xl p-4 flex items-center gap-4 shadow-xl max-w-md">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-on-surface">AI Projection</p>
            <p className="text-xs text-on-surface-variant leading-relaxed">Applying these fixes will increase your interview callback rate by <span className="text-tertiary font-bold">42%</span> based on current market trends.</p>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 w-full z-50 px-6 pb-8 pointer-events-none left-0">
        <div className="max-w-xl mx-auto pointer-events-auto">
          <button className="w-full bg-primary-container/90 backdrop-blur-xl hover:bg-primary-container text-on-primary-container py-5 px-8 rounded-2xl flex items-center justify-center gap-3 shadow-2xl transition-all active:scale-95 group">
            <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform fill-current" />
            <span className="font-headline font-bold text-lg">Apply All Improvements</span>
          </button>
        </div>
      </div>
    </main>
  );
}

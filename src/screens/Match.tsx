import { Clipboard, Link as LinkIcon, Lightbulb, CheckCircle, AlertTriangle, TrendingUp, Sparkles } from 'lucide-react';

export default function Match() {
  return (
    <main className="pt-24 px-6 max-w-5xl mx-auto space-y-10 pb-32">
      {/* Hero Section: Input Area */}
      <section className="space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Smart Job Match</h1>
          <p className="text-on-surface-variant max-w-2xl">Paste the target job description below. Our AI will analyze your profile and calculate the compatibility score in seconds.</p>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-10 group-focus-within:opacity-25 transition duration-500"></div>
          <div className="relative bg-surface-container-lowest rounded-xl p-1">
            <textarea 
              className="w-full h-48 p-6 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline font-body resize-none" 
              placeholder="Paste the Job Description here (e.g. key responsibilities, requirements)..."
            ></textarea>
            <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-b-lg">
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors">
                  <Clipboard className="w-4 h-4" />
                  Paste text
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors">
                  <LinkIcon className="w-4 h-4" />
                  URL
                </button>
              </div>
              <button className="bg-gradient-to-r from-primary to-primary-container text-white px-8 py-2.5 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                Analyze Match
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Analysis Results Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Match Score & Actions */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-lowest p-8 rounded-3xl text-center space-y-6 border-b-4 border-primary/10">
            <h3 className="text-sm font-bold font-label tracking-widest uppercase text-outline">Overall Match</h3>
            <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle className="text-surface-container" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12"></circle>
                <circle className="text-primary" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="553" strokeDashoffset="110" strokeLinecap="round" strokeWidth="12"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-extrabold font-headline text-on-surface">82<span className="text-2xl opacity-40">%</span></span>
                <span className="text-xs font-bold text-tertiary uppercase tracking-tighter">Strong Fit</span>
              </div>
            </div>
            <div className="space-y-4">
              <button className="w-full bg-gradient-to-r from-primary to-primary-container text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:opacity-90 transition-all active:scale-[0.98]">
                <Sparkles className="w-5 h-5 fill-current" />
                Optimize my resume
              </button>
              <p className="text-[11px] text-outline px-4 italic leading-relaxed">
                AI Recommendation: Increase focus on "System Architecture" and "Agile Leadership" to reach 95%+
              </p>
            </div>
          </div>
          <div className="bg-secondary-container p-6 rounded-3xl text-on-secondary-container">
            <div className="flex items-center gap-3 mb-3">
              <Lightbulb className="w-5 h-5" />
              <h4 className="font-bold font-headline">AI Insight</h4>
            </div>
            <p className="text-sm leading-relaxed opacity-90">
              Your previous experience at Google aligns perfectly with this role's scalability requirements. Emphasize your Python expertise more clearly.
            </p>
          </div>
        </div>

        {/* Right Column: Skills Analysis */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Matched Skills */}
          <div className="bg-surface-container-low p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold font-headline flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-tertiary fill-current" />
                Matched Skills
              </h3>
              <span className="text-xs font-bold bg-tertiary/10 text-tertiary px-3 py-1 rounded-full">12 Found</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['React.js', 'TypeScript', 'UI Design', 'Team Mentoring', 'Figma', 'Node.js'].map(skill => (
                <span key={skill} className="px-4 py-2 bg-surface-container-lowest rounded-xl text-sm font-medium text-on-surface shadow-sm border border-tertiary/20">{skill}</span>
              ))}
            </div>
          </div>
          {/* Missing Skills */}
          <div className="bg-surface-container-low p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold font-headline flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-error fill-current" />
                Missing Skills
              </h3>
              <span className="text-xs font-bold bg-error/10 text-error px-3 py-1 rounded-full">4 Gaps</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Kubernetes', 'GraphQL', 'Redux Toolkit', 'Docker'].map(skill => (
                <span key={skill} className="px-4 py-2 bg-surface-container-lowest rounded-xl text-sm font-medium text-on-surface shadow-sm border border-error/20">{skill}</span>
              ))}
            </div>
          </div>
          {/* Market Context Card */}
          <div className="md:col-span-2 bg-surface-container-lowest p-6 rounded-3xl flex items-center gap-6 border border-outline-variant/20">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-on-surface">Market Demand</h4>
              <p className="text-sm text-on-surface-variant">This role is 20% above the average salary range for your current seniority. Matching probability is high compared to other candidates.</p>
            </div>
          </div>
          {/* Visual Detail Card */}
          <div className="md:col-span-2 h-48 rounded-3xl overflow-hidden relative group">
            <img 
              className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
              src="https://picsum.photos/seed/tech/1200/400"
              referrerPolicy="no-referrer"
              alt="Tech visualization"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="font-extrabold text-2xl font-headline text-on-surface">Expert Level Path</h4>
              <p className="text-sm text-on-surface-variant">Unlock personalized learning to bridge the Kubernetes gap.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

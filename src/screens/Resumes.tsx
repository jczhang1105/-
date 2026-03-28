import { PlusCircle, Edit2, Copy, FileText, Lock, Zap, Plus, Sparkles } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Resumes() {
  const resumes = [
    { id: 1, name: 'Senior Dev - Google', target: 'Staff Software Engineer', status: 'Applied', edited: '2d ago', skills: ['JS', 'TS', 'RT'], match: '94%' },
    { id: 2, name: 'Product Designer - Meta', target: 'Senior UX Designer', status: 'Completed', edited: '5h ago', skills: ['UX', 'FI'], match: null },
    { id: 3, name: 'Creative Lead - Apple', target: 'Design Manager', status: 'Draft', edited: 'Started yesterday', progress: 60 },
    { id: 4, name: 'Growth Lead - Airbnb', target: 'Head of Marketing', status: 'Applied', edited: '1w ago', match: '98% AI Match' },
  ];

  return (
    <main className="pt-24 px-6 max-w-5xl mx-auto pb-32">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-xl">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface mb-2">My Resumes</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed">Curate your career narrative. Manage bespoke versions of your professional journey tailored for global impact.</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3.5 rounded-xl font-semibold shadow-lg shadow-primary/20 hover:opacity-90 active:scale-95 transition-all">
          <PlusCircle className="w-5 h-5" />
          <span>Create New Resume</span>
        </button>
      </div>

      {/* Resume Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resumes.map((resume) => (
          <div key={resume.id} className="group relative bg-surface-container-lowest rounded-xl p-6 transition-all duration-300 hover:bg-surface-container-low border border-outline-variant/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-label font-bold tracking-widest uppercase",
                resume.status === 'Applied' ? "bg-tertiary-fixed text-on-tertiary-fixed" :
                resume.status === 'Completed' ? "bg-secondary-fixed text-on-secondary-fixed" :
                "bg-surface-container-highest text-on-surface-variant"
              )}>
                {resume.status}
              </div>
              <span className="text-on-surface-variant text-xs font-medium">{resume.edited}</span>
            </div>
            <h3 className="text-xl font-headline font-bold text-on-surface mb-1">{resume.name}</h3>
            <p className="text-on-surface-variant text-sm mb-6">Target: {resume.target}</p>
            
            {resume.progress ? (
              <div className="flex items-center gap-2 mb-8">
                <div className="w-full bg-surface-container h-1 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full" style={{ width: `${resume.progress}%` }}></div>
                </div>
                <span className="text-[10px] text-outline font-bold shrink-0">{resume.progress}% COMPLETE</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 mb-8">
                {resume.skills && (
                  <div className="flex -space-x-2">
                    {resume.skills.map(s => (
                      <div key={s} className="w-6 h-6 rounded-full border-2 border-surface-container-lowest bg-slate-200 flex items-center justify-center text-[10px] font-bold">{s}</div>
                    ))}
                  </div>
                )}
                {resume.match && (
                  <span className={cn(
                    "text-[11px] font-bold px-2 py-0.5 rounded",
                    resume.match.includes('%') ? "text-primary bg-primary/10" : "text-outline font-medium"
                  )}>
                    {resume.match.includes('%') ? resume.match : `+4 Skills Matched`}
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
              <div className="flex gap-2">
                <button className="p-2 text-on-surface-variant hover:bg-primary/10 hover:text-primary rounded-lg transition-colors">
                  <Edit2 className="w-5 h-5" />
                </button>
                <button className="p-2 text-on-surface-variant hover:bg-primary/10 hover:text-primary rounded-lg transition-colors">
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              {resume.status === 'Draft' ? (
                <button className="flex items-center gap-1.5 text-outline cursor-not-allowed font-semibold text-sm px-3 py-1.5" disabled>
                  <Lock className="w-4 h-4" />
                  <span>Export</span>
                </button>
              ) : (
                <button className="flex items-center gap-1.5 text-primary font-semibold text-sm px-3 py-1.5 hover:bg-primary/5 rounded-lg transition-colors">
                  <FileText className="w-4 h-4" />
                  <span>Export</span>
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Empty Placeholder */}
        <div className="flex flex-col items-center justify-center bg-surface-container-low/30 border-2 border-dashed border-outline-variant/30 rounded-xl p-6 group hover:border-primary/50 transition-all cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-outline group-hover:bg-primary/10 group-hover:text-primary transition-colors mb-3">
            <Sparkles className="w-7 h-7" />
          </div>
          <p className="font-headline font-bold text-on-surface">Generate with AI</p>
          <p className="text-[10px] text-outline font-label uppercase tracking-tighter mt-1">Smart Template</p>
        </div>
      </div>

      {/* AI Insight Section */}
      <section className="mt-16 p-8 bg-surface-container-low rounded-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shrink-0 shadow-xl shadow-primary/20">
            <Zap className="w-10 h-10 fill-current" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-headline font-extrabold text-on-surface mb-2">Curator Insights</h2>
            <p className="text-on-surface-variant leading-relaxed">Your "Senior Dev - Google" resume has a <span className="text-tertiary font-bold">94% alignment</span> with current market trends for distributed systems roles. Consider highlighting your Kubernetes experience more prominently to reach 98%.</p>
          </div>
          <button className="px-6 py-2.5 bg-surface-container-lowest text-on-surface font-semibold rounded-lg hover:bg-surface-container transition-colors shadow-sm">View Analysis</button>
        </div>
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
      </section>

      {/* FAB */}
      <button className="fixed right-6 bottom-28 md:bottom-8 w-14 h-14 bg-primary text-white rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40">
        <Plus className="w-8 h-8" />
      </button>
    </main>
  );
}

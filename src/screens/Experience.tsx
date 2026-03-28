import { Search, Rocket, Sparkles, Plus, Scan } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Experience() {
  const filters = ['All', 'Education', 'Research', 'Award', 'Work', 'Other'];

  return (
    <main className="pt-24 px-6 max-w-4xl mx-auto pb-32">
      {/* Search & Filter Section */}
      <section className="mb-10">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
          <input 
            className="w-full pl-12 pr-4 py-4 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all font-body text-on-surface" 
            placeholder="Search through your experiences..." 
            type="text"
          />
        </div>
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 no-scrollbar">
          {filters.map((filter, i) => (
            <button 
              key={filter}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap active:scale-95 transition-all",
                i === 0 ? "bg-primary text-on-primary font-semibold" : 
                filter === 'Work' ? "bg-secondary text-on-secondary" :
                "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Experience List */}
      <div className="grid gap-8">
        {/* Card 1: Work */}
        <article className="group relative bg-surface-container-lowest p-8 rounded-[2rem] transition-all hover:bg-white hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 bg-secondary-fixed text-on-secondary-fixed-variant rounded">Work Experience</span>
                <span className="text-outline text-xs">•</span>
                <span className="text-outline text-xs font-medium">Dec 2021 — Present</span>
              </div>
              <h3 className="text-2xl font-bold font-headline text-on-surface tracking-tight group-hover:text-primary transition-colors">Senior Software Engineer</h3>
              <p className="text-primary font-medium text-sm mt-1">TechSphere Global Solutions</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary-container">
              <Rocket className="w-6 h-6" />
            </div>
          </div>
          <ul className="space-y-3 mb-8 text-on-surface-variant leading-relaxed">
            <li className="flex gap-3">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
              <span>Architected a high-throughput microservices ecosystem processing 2M+ daily requests using Node.js and Kubernetes.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
              <span>Reduced cloud infrastructure costs by 24% through automated resource scaling and strategic container orchestration.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
              <span>Mentored a cross-functional team of 12 developers, implementing modern CI/CD pipelines and TDD practices.</span>
            </li>
          </ul>
          <div className="flex flex-wrap gap-2 pt-6 border-t border-outline-variant/20">
            {['Kubernetes', 'TypeScript', 'System Design', 'Cloud Arch'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-surface-container text-xs font-semibold text-on-surface-variant rounded-lg">{tag}</span>
            ))}
            <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant text-xs font-bold rounded-lg flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              AI Verified
            </span>
          </div>
        </article>

        {/* Card 2: Research */}
        <article className="group relative bg-surface-container-lowest p-8 rounded-[2rem] transition-all hover:bg-white hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded">Research</span>
                <span className="text-outline text-xs">•</span>
                <span className="text-outline text-xs font-medium">Aug 2020 — Nov 2021</span>
              </div>
              <h3 className="text-2xl font-bold font-headline text-on-surface tracking-tight group-hover:text-primary transition-colors">ML Lead Researcher</h3>
              <p className="text-primary font-medium text-sm mt-1">Stanford Intelligence Lab</p>
            </div>
          </div>
          <ul className="space-y-3 mb-8 text-on-surface-variant leading-relaxed">
            <li className="flex gap-3">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-tertiary shrink-0"></span>
              <span>Published 3 papers on Transformer efficiency in CVPR regarding sparse attention mechanisms.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-tertiary shrink-0"></span>
              <span>Developed a proprietary dataset for low-resource language translation models.</span>
            </li>
          </ul>
          <div className="flex flex-wrap gap-2 pt-6 border-t border-outline-variant/20">
            {['PyTorch', 'NLP', 'Deep Learning'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-surface-container text-xs font-semibold text-on-surface-variant rounded-lg">{tag}</span>
            ))}
          </div>
        </article>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-32 right-8 z-40 flex flex-col items-end gap-3">
        <div className="group flex items-center gap-3">
          <span className="bg-surface-container-highest px-3 py-1.5 rounded-lg text-xs font-bold text-on-surface opacity-0 group-hover:opacity-100 transition-opacity">Import with OCR</span>
          <button className="w-14 h-14 rounded-2xl bg-primary text-on-primary shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
            <Scan className="w-6 h-6" />
          </button>
        </div>
        <div className="group flex items-center gap-3">
          <span className="bg-surface-container-highest px-3 py-1.5 rounded-lg text-xs font-bold text-on-surface opacity-0 group-hover:opacity-100 transition-opacity">Manual Entry</span>
          <button className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-[0_12px_24px_rgba(0,88,188,0.3)] flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
            <Plus className="w-8 h-8" />
          </button>
        </div>
      </div>
    </main>
  );
}

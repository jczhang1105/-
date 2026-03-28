import { Settings } from 'lucide-react';

export default function TopAppBar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-slate-50/70 dark:bg-slate-950/70 backdrop-blur-xl flex justify-between items-center px-6 h-16">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container">
          <img 
            alt="User Profile" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHjrhJ8YhlCzM7ybMeNf6aQcstgBKMChi88ohqMcOgTKM1OTfHupMC4oDtL37evcLnn5zoQieNFy4qBm8beRSmxmeanXrPm6xoHrRT08t3-KbgxdMMsWV0s4-IiczfOfaiDt5FcVS4pNEAkOSt_ctTJlPpSFWEhjbEQcfIh0KfbpkrbKWyrNwBPn2cm351D7PhhXsIr_n3LsE-deGKelfDdbZ_KvydCcoSnR3P2Sc6RaHOtDmEPIWr5mL3RLecMPprYsYhDpTHHLQ"
            referrerPolicy="no-referrer"
          />
        </div>
        <span className="text-xl font-extrabold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent font-headline">Intelligent Curator</span>
      </div>
      <button className="text-slate-500 hover:opacity-80 transition-opacity active:scale-95">
        <Settings className="w-6 h-6" />
      </button>
    </header>
  );
}

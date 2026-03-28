import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, BarChart2, FileText, User } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function BottomNavBar() {
  const location = useLocation();

  const navItems = [
    { name: '首页', path: '/', icon: Home },
    { name: '经历', path: '/experience', icon: Briefcase },
    { name: '匹配', path: '/match', icon: BarChart2 },
    { name: '简历', path: '/resumes', icon: FileText },
    { name: '我的', path: '/profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-slate-50/70 dark:bg-slate-950/70 backdrop-blur-xl z-50 rounded-t-3xl shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center px-4 py-1.5 transition-all active:scale-90 duration-200",
              isActive 
                ? "bg-blue-100/50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-2xl" 
                : "text-slate-400 dark:text-slate-500 hover:text-blue-600"
            )}
          >
            <item.icon className={cn("w-6 h-6", isActive && "fill-current")} />
            <span className="font-inter text-[10px] font-medium uppercase tracking-widest mt-1">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}

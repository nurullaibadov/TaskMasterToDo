import React from 'react';
import { useTasks } from '@/contexts/TaskContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { TrendingUp } from 'lucide-react';

const ProgressRing: React.FC = () => {
  const { stats } = useTasks();
  const { t } = useLanguage();

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (stats.completionRate / 100) * circumference;

  return (
    <div className="glass-card rounded-2xl p-6 premium-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold text-foreground">
          {t.productivityScore}
        </h3>
        <TrendingUp className="w-5 h-5 text-primary" />
      </div>

      <div className="flex items-center justify-center">
        <div className="relative w-32 h-32">
          {/* Background ring */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              className="text-secondary"
            />
            {/* Progress ring */}
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="url(#gradient)"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-display font-bold text-foreground">
              {stats.completionRate}%
            </span>
            <span className="text-xs text-muted-foreground mt-1">
              {t.completed}
            </span>
          </div>
        </div>
      </div>

      {/* Stats breakdown */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-secondary/50 rounded-xl">
          <p className="text-2xl font-display font-bold text-success">{stats.completed}</p>
          <p className="text-xs text-muted-foreground">{t.completed}</p>
        </div>
        <div className="text-center p-3 bg-secondary/50 rounded-xl">
          <p className="text-2xl font-display font-bold text-warning">{stats.pending}</p>
          <p className="text-xs text-muted-foreground">{t.pending}</p>
        </div>
      </div>
    </div>
  );
};

export default ProgressRing;

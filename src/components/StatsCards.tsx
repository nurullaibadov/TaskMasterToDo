import React from 'react';
import { useTasks } from '@/contexts/TaskContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { CheckCircle2, Clock, AlertTriangle, ListTodo, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const StatsCards: React.FC = () => {
  const { stats } = useTasks();
  const { t } = useLanguage();

  const cards = [
    {
      title: t.totalTasks,
      value: stats.total,
      icon: ListTodo,
      gradient: 'from-primary/20 to-primary/5',
      iconBg: 'bg-primary/20',
      iconColor: 'text-primary',
    },
    {
      title: t.completedTasks,
      value: stats.completed,
      icon: CheckCircle2,
      gradient: 'from-success/20 to-success/5',
      iconBg: 'bg-success/20',
      iconColor: 'text-success',
    },
    {
      title: t.pendingTasks,
      value: stats.pending + stats.inProgress,
      icon: Clock,
      gradient: 'from-warning/20 to-warning/5',
      iconBg: 'bg-warning/20',
      iconColor: 'text-warning',
    },
    {
      title: t.overdueTasks,
      value: stats.overdue,
      icon: AlertTriangle,
      gradient: 'from-destructive/20 to-destructive/5',
      iconBg: 'bg-destructive/20',
      iconColor: 'text-destructive',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className={cn(
            'glass-card rounded-2xl p-5 premium-card animate-fade-in',
            'bg-gradient-to-br',
            card.gradient
          )}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
              <p className="text-3xl font-display font-bold mt-1 text-foreground">
                {card.value}
              </p>
            </div>
            <div className={cn('p-3 rounded-xl', card.iconBg)}>
              <card.icon className={cn('w-5 h-5', card.iconColor)} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;

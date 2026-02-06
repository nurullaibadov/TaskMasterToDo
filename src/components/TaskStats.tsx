import React from 'react';
import { useTasks, Category, Priority } from '@/contexts/TaskContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Briefcase, User, ShoppingCart, Heart, DollarSign, GraduationCap,
  TrendingUp, Target, Clock, CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

const TaskStats: React.FC = () => {
  const { tasks, stats } = useTasks();
  const { t } = useLanguage();

  const categoryData: { category: Category; icon: React.ReactNode; color: string }[] = [
    { category: 'work', icon: <Briefcase className="w-4 h-4" />, color: 'bg-blue-500' },
    { category: 'personal', icon: <User className="w-4 h-4" />, color: 'bg-purple-500' },
    { category: 'shopping', icon: <ShoppingCart className="w-4 h-4" />, color: 'bg-pink-500' },
    { category: 'health', icon: <Heart className="w-4 h-4" />, color: 'bg-red-500' },
    { category: 'finance', icon: <DollarSign className="w-4 h-4" />, color: 'bg-green-500' },
    { category: 'education', icon: <GraduationCap className="w-4 h-4" />, color: 'bg-amber-500' },
  ];

  const categoryLabels: Record<Category, string> = {
    work: t.work,
    personal: t.personal,
    shopping: t.shopping,
    health: t.health,
    finance: t.finance,
    education: t.education,
  };

  const getCategoryCount = (category: Category) => 
    tasks.filter(t => t.category === category).length;

  const getPriorityCount = (priority: Priority) => 
    tasks.filter(t => t.priority === priority).length;

  const maxCategoryCount = Math.max(...categoryData.map(c => getCategoryCount(c.category)), 1);

  return (
    <div className="glass-card rounded-2xl p-6 border border-border/50">
      <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-primary" />
        {t.taskStats || 'Task Statistics'}
      </h3>

      {/* Priority Distribution */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-muted-foreground mb-3">
          {t.priorityDistribution || 'Priority Distribution'}
        </h4>
        <div className="grid grid-cols-3 gap-3">
          {(['high', 'medium', 'low'] as Priority[]).map((priority) => {
            const count = getPriorityCount(priority);
            const percentage = tasks.length > 0 ? Math.round((count / tasks.length) * 100) : 0;
            const colors = {
              high: 'bg-destructive/20 border-destructive text-destructive',
              medium: 'bg-warning/20 border-warning text-warning',
              low: 'bg-success/20 border-success text-success',
            };
            const labels = {
              high: t.high,
              medium: t.medium,
              low: t.low,
            };

            return (
              <div
                key={priority}
                className={cn(
                  'rounded-xl p-3 border-2 text-center transition-all hover:scale-105',
                  colors[priority]
                )}
              >
                <span className="text-2xl font-bold">{count}</span>
                <p className="text-xs mt-1">{labels[priority]}</p>
                <div className="w-full bg-background/50 rounded-full h-1 mt-2">
                  <div 
                    className="h-full rounded-full bg-current transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Bars */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-muted-foreground mb-3">
          {t.categoryBreakdown}
        </h4>
        <div className="space-y-3">
          {categoryData.map(({ category, icon, color }) => {
            const count = getCategoryCount(category);
            const percentage = (count / maxCategoryCount) * 100;

            return (
              <div key={category} className="flex items-center gap-3">
                <div className={cn('p-2 rounded-lg text-white', color)}>
                  {icon}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-foreground">{categoryLabels[category]}</span>
                    <span className="text-muted-foreground">{count}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                    <div
                      className={cn('h-full rounded-full transition-all duration-700', color)}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-secondary/50 rounded-xl p-4 text-center">
          <Target className="w-6 h-6 mx-auto text-primary mb-2" />
          <span className="text-2xl font-bold text-foreground">{stats.total}</span>
          <p className="text-xs text-muted-foreground">{t.totalTasks}</p>
        </div>
        <div className="bg-secondary/50 rounded-xl p-4 text-center">
          <CheckCircle2 className="w-6 h-6 mx-auto text-success mb-2" />
          <span className="text-2xl font-bold text-foreground">{stats.completed}</span>
          <p className="text-xs text-muted-foreground">{t.completed}</p>
        </div>
        <div className="bg-secondary/50 rounded-xl p-4 text-center">
          <Clock className="w-6 h-6 mx-auto text-warning mb-2" />
          <span className="text-2xl font-bold text-foreground">{stats.inProgress}</span>
          <p className="text-xs text-muted-foreground">{t.inProgress}</p>
        </div>
        <div className="bg-secondary/50 rounded-xl p-4 text-center">
          <TrendingUp className="w-6 h-6 mx-auto text-accent mb-2" />
          <span className="text-2xl font-bold text-foreground">{stats.completionRate}%</span>
          <p className="text-xs text-muted-foreground">{t.productivityScore}</p>
        </div>
      </div>
    </div>
  );
};

export default TaskStats;

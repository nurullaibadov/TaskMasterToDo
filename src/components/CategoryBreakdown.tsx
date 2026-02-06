import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTasks, Category } from '@/contexts/TaskContext';
import { cn } from '@/lib/utils';

const CategoryBreakdown: React.FC = () => {
  const { t } = useLanguage();
  const { tasks, getTasksByCategory } = useTasks();

  const categories: { id: Category; label: string; emoji: string; color: string }[] = [
    { id: 'work', label: t.work, emoji: '💼', color: 'bg-chart-1' },
    { id: 'personal', label: t.personal, emoji: '👤', color: 'bg-chart-2' },
    { id: 'shopping', label: t.shopping, emoji: '🛒', color: 'bg-chart-3' },
    { id: 'health', label: t.health, emoji: '💪', color: 'bg-chart-4' },
    { id: 'finance', label: t.finance, emoji: '💰', color: 'bg-chart-5' },
    { id: 'education', label: t.education, emoji: '📚', color: 'bg-primary' },
  ];

  const categoryData = categories.map((cat) => ({
    ...cat,
    count: getTasksByCategory(cat.id).length,
    completed: getTasksByCategory(cat.id).filter((t) => t.status === 'completed').length,
  })).filter((cat) => cat.count > 0);

  const totalTasks = tasks.length || 1;

  return (
    <div className="glass-card rounded-2xl p-6 premium-card h-full">
      <h3 className="font-display text-lg font-semibold text-foreground mb-5">
        {t.categories}
      </h3>

      {categoryData.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-sm text-muted-foreground">{t.noTasks}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {categoryData.map((cat) => {
            const percentage = Math.round((cat.count / totalTasks) * 100);
            const completionRate = cat.count > 0 ? Math.round((cat.completed / cat.count) * 100) : 0;

            return (
              <div key={cat.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{cat.emoji}</span>
                    <span className="text-sm font-medium text-foreground">{cat.label}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {cat.completed}/{cat.count}
                  </span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={cn('h-full rounded-full transition-all duration-1000', cat.color)}
                    style={{ width: `${completionRate}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CategoryBreakdown;

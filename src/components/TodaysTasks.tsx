import React from 'react';
import { useTasks } from '@/contexts/TaskContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Calendar, ArrowRight } from 'lucide-react';
import { format, isToday, isPast } from 'date-fns';
import { cn } from '@/lib/utils';

const TodaysTasks: React.FC = () => {
  const { getTodaysTasks, toggleTaskComplete } = useTasks();
  const { t } = useLanguage();
  
  const todaysTasks = getTodaysTasks();

  return (
    <div className="glass-card rounded-2xl p-6 premium-card h-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          {t.todaysTasks}
        </h3>
        <span className="text-sm text-muted-foreground">
          {format(new Date(), 'MMM d, yyyy')}
        </span>
      </div>

      {todaysTasks.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-success/10 flex items-center justify-center">
            <Calendar className="w-6 h-6 text-success" />
          </div>
          <p className="text-sm text-muted-foreground">
            No tasks for today. Enjoy your day! ✨
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {todaysTasks.slice(0, 5).map((task) => (
            <div
              key={task.id}
              className={cn(
                'flex items-center gap-3 p-3 rounded-xl bg-secondary/50 transition-all duration-200 hover:bg-secondary',
                task.status === 'completed' && 'opacity-60'
              )}
            >
              <button
                onClick={() => toggleTaskComplete(task.id)}
                className={cn(
                  'flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all',
                  task.status === 'completed'
                    ? 'bg-success border-success'
                    : 'border-border hover:border-primary'
                )}
              />
              <span
                className={cn(
                  'flex-1 text-sm font-medium truncate',
                  task.status === 'completed' && 'line-through text-muted-foreground'
                )}
              >
                {task.title}
              </span>
              <span
                className={cn(
                  'flex-shrink-0 w-2 h-2 rounded-full',
                  task.priority === 'high' && 'bg-destructive',
                  task.priority === 'medium' && 'bg-warning',
                  task.priority === 'low' && 'bg-success'
                )}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TodaysTasks;

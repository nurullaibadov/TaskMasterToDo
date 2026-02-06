import React, { useState } from 'react';
import { useTasks, Task, Priority, Category, TaskStatus } from '@/contexts/TaskContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Check, Trash2, Edit2, Calendar, Flag, Clock, MoreVertical } from 'lucide-react';
import { format, isToday, isTomorrow, isPast } from 'date-fns';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit }) => {
  const { toggleTaskComplete, deleteTask } = useTasks();
  const { t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);

  const priorityConfig: Record<Priority, { class: string; label: string }> = {
    high: { class: 'priority-high', label: t.high },
    medium: { class: 'priority-medium', label: t.medium },
    low: { class: 'priority-low', label: t.low },
  };

  const categoryConfig: Record<Category, { emoji: string; label: string }> = {
    work: { emoji: '💼', label: t.work },
    personal: { emoji: '👤', label: t.personal },
    shopping: { emoji: '🛒', label: t.shopping },
    health: { emoji: '💪', label: t.health },
    finance: { emoji: '💰', label: t.finance },
    education: { emoji: '📚', label: t.education },
  };

  const formatDueDate = (date: Date | null): string => {
    if (!date) return '';
    if (isToday(date)) return t.today;
    if (isTomorrow(date)) return t.tomorrow;
    return format(date, 'MMM d');
  };

  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && task.status !== 'completed';
  const isCompleted = task.status === 'completed';

  return (
    <div
      className={cn(
        'group relative glass-card rounded-xl p-4 transition-all duration-300 premium-card',
        isCompleted && 'opacity-60',
        isHovered && 'ring-2 ring-primary/30'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Priority indicator */}
      <div
        className={cn(
          'absolute left-0 top-0 bottom-0 w-1 rounded-l-xl transition-all duration-300',
          task.priority === 'high' && 'bg-destructive',
          task.priority === 'medium' && 'bg-warning',
          task.priority === 'low' && 'bg-success'
        )}
      />

      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => toggleTaskComplete(task.id)}
          className={cn(
            'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300',
            isCompleted
              ? 'bg-success border-success text-success-foreground animate-check-bounce'
              : 'border-border hover:border-primary hover:bg-primary/10'
          )}
        >
          {isCompleted && <Check className="w-4 h-4" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={cn(
                'font-medium text-foreground transition-all duration-300',
                isCompleted && 'line-through text-muted-foreground'
              )}
            >
              {task.title}
            </h3>

            {/* Actions menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 hover:bg-secondary rounded-md">
                  <MoreVertical className="w-4 h-4 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-card">
                <DropdownMenuItem onClick={() => onEdit(task)} className="cursor-pointer">
                  <Edit2 className="w-4 h-4 mr-2" />
                  {t.edit}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => deleteTask(task.id)}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  {t.delete}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {task.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {/* Category */}
            <span className="inline-flex items-center gap-1 text-xs bg-secondary px-2 py-1 rounded-full">
              <span>{categoryConfig[task.category].emoji}</span>
              <span>{categoryConfig[task.category].label}</span>
            </span>

            {/* Priority */}
            <span
              className={cn(
                'inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full',
                priorityConfig[task.priority].class
              )}
            >
              <Flag className="w-3 h-3" />
              {priorityConfig[task.priority].label}
            </span>

            {/* Due date */}
            {task.dueDate && (
              <span
                className={cn(
                  'inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full',
                  isOverdue
                    ? 'bg-destructive/15 text-destructive border border-destructive/30'
                    : 'bg-secondary text-secondary-foreground'
                )}
              >
                {isOverdue ? (
                  <Clock className="w-3 h-3" />
                ) : (
                  <Calendar className="w-3 h-3" />
                )}
                {formatDueDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

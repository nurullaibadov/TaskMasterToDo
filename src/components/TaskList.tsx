import React, { useState } from 'react';
import { useTasks, Task, TaskStatus } from '@/contexts/TaskContext';
import { useLanguage } from '@/contexts/LanguageContext';
import TaskCard from './TaskCard';
import EditTaskModal from './EditTaskModal';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

const TaskList: React.FC = () => {
  const { tasks } = useTasks();
  const { t } = useLanguage();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const groupedTasks = {
    'in-progress': filteredTasks.filter(t => t.status === 'in-progress'),
    pending: filteredTasks.filter(t => t.status === 'pending'),
    completed: filteredTasks.filter(t => t.status === 'completed'),
  };

  const statusLabels: Record<TaskStatus, string> = {
    'in-progress': t.inProgress,
    pending: t.pending,
    completed: t.completed,
  };

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.search}
            className="pl-10 glass-card border-border/50 focus:border-primary transition-colors"
          />
        </div>

        {/* Status Filter */}
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as TaskStatus | 'all')}>
          <SelectTrigger className="w-full sm:w-[180px] glass-card border-border/50">
            <SlidersHorizontal className="w-4 h-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder={t.filter} />
          </SelectTrigger>
          <SelectContent className="glass-card">
            <SelectItem value="all">{t.allTasks}</SelectItem>
            <SelectItem value="pending">{t.pending}</SelectItem>
            <SelectItem value="in-progress">{t.inProgress}</SelectItem>
            <SelectItem value="completed">{t.completed}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tasks */}
      {filteredTasks.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <Filter className="w-8 h-8 text-primary" />
          </div>
          <p className="text-lg font-medium text-foreground mb-2">{t.noTasks}</p>
          <p className="text-muted-foreground">{t.quickAdd}</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* In Progress */}
          {groupedTasks['in-progress'].length > 0 && (
            <div className="space-y-3 stagger-children">
              <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-warning animate-pulse" />
                {statusLabels['in-progress']} ({groupedTasks['in-progress'].length})
              </h3>
              <div className="grid gap-3">
                {groupedTasks['in-progress'].map((task) => (
                  <TaskCard key={task.id} task={task} onEdit={setEditingTask} />
                ))}
              </div>
            </div>
          )}

          {/* Pending */}
          {groupedTasks.pending.length > 0 && (
            <div className="space-y-3 stagger-children">
              <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {statusLabels.pending} ({groupedTasks.pending.length})
              </h3>
              <div className="grid gap-3">
                {groupedTasks.pending.map((task) => (
                  <TaskCard key={task.id} task={task} onEdit={setEditingTask} />
                ))}
              </div>
            </div>
          )}

          {/* Completed */}
          {groupedTasks.completed.length > 0 && (
            <div className="space-y-3 stagger-children">
              <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success" />
                {statusLabels.completed} ({groupedTasks.completed.length})
              </h3>
              <div className="grid gap-3">
                {groupedTasks.completed.map((task) => (
                  <TaskCard key={task.id} task={task} onEdit={setEditingTask} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Edit Modal */}
      <EditTaskModal
        task={editingTask}
        open={!!editingTask}
        onOpenChange={(open) => !open && setEditingTask(null)}
      />
    </div>
  );
};

export default TaskList;

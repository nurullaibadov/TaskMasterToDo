import React, { useState } from 'react';
import { Plus, X, ListTodo, Clock, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FloatingActionButtonProps {
  onAddTask: () => void;
  onShowTimer?: () => void;
  onShowStats?: () => void;
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onAddTask,
  onShowTimer,
  onShowStats,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { icon: <ListTodo className="w-5 h-5" />, label: 'Add Task', onClick: onAddTask },
    { icon: <Clock className="w-5 h-5" />, label: 'Timer', onClick: onShowTimer },
    { icon: <BarChart3 className="w-5 h-5" />, label: 'Stats', onClick: onShowStats },
  ].filter(a => a.onClick);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Sub-buttons */}
      <div className={cn(
        'flex flex-col gap-3 mb-3 transition-all duration-300',
        isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      )}>
        {actions.map((action, index) => (
          <button
            key={action.label}
            onClick={() => {
              action.onClick?.();
              setIsOpen(false);
            }}
            className={cn(
              'w-12 h-12 rounded-full bg-secondary text-foreground shadow-lg flex items-center justify-center',
              'hover:bg-primary hover:text-primary-foreground transition-all duration-300',
              'transform hover:scale-110'
            )}
            style={{ 
              transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
              transform: isOpen ? 'scale(1)' : 'scale(0.8)'
            }}
          >
            {action.icon}
          </button>
        ))}
      </div>

      {/* Main FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-14 h-14 rounded-full btn-luxury shadow-luxury flex items-center justify-center',
          'transition-all duration-300 transform',
          isOpen && 'rotate-45 bg-destructive hover:bg-destructive/90'
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
      </button>

      {/* Ripple effect */}
      {!isOpen && (
        <span className="absolute inset-0 rounded-full animate-ping bg-primary/30 -z-10" />
      )}
    </div>
  );
};

export default FloatingActionButton;

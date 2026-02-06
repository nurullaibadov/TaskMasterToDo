import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type TimerMode = 'work' | 'break' | 'longBreak';

const TIMER_SETTINGS = {
  work: 25 * 60,
  break: 5 * 60,
  longBreak: 15 * 60,
};

const PomodoroTimer: React.FC = () => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(TIMER_SETTINGS.work);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  const totalTime = TIMER_SETTINGS[mode];
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = useCallback(() => {
    setTimeLeft(TIMER_SETTINGS[mode]);
    setIsRunning(false);
  }, [mode]);

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setTimeLeft(TIMER_SETTINGS[newMode]);
    setIsRunning(false);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      if (mode === 'work') {
        setSessions((prev) => prev + 1);
        const newSessions = sessions + 1;
        if (newSessions % 4 === 0) {
          switchMode('longBreak');
        } else {
          switchMode('break');
        }
      } else {
        switchMode('work');
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, sessions]);

  const modeLabels = {
    work: t.focusTime || 'Focus Time',
    break: t.shortBreak || 'Short Break',
    longBreak: t.longBreak || 'Long Break',
  };

  const modeColors = {
    work: 'text-primary',
    break: 'text-success',
    longBreak: 'text-accent',
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-border/50">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          Pomodoro Timer
        </h3>
        <span className="text-sm text-muted-foreground">
          {sessions} {t.sessions || 'sessions'}
        </span>
      </div>

      {/* Mode Tabs */}
      <div className="flex gap-2 mb-6">
        {(['work', 'break', 'longBreak'] as TimerMode[]).map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className={cn(
              'flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-300',
              mode === m
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'
            )}
          >
            {m === 'work' && <Brain className="w-4 h-4 inline mr-1" />}
            {m === 'break' && <Coffee className="w-4 h-4 inline mr-1" />}
            {m === 'longBreak' && <Coffee className="w-4 h-4 inline mr-1" />}
            {modeLabels[m]}
          </button>
        ))}
      </div>

      {/* Timer Circle */}
      <div className="relative w-64 h-64 mx-auto mb-6">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-secondary"
          />
          {/* Progress circle */}
          <circle
            cx="128"
            cy="128"
            r="120"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            className={cn('transition-all duration-1000', modeColors[mode])}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset,
            }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {/* Animated dots */}
          <div className="flex gap-1 mb-2">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  'w-2 h-2 rounded-full bg-primary transition-all duration-300',
                  isRunning && 'animate-pulse'
                )}
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>

          {/* Time display */}
          <span className="font-display text-5xl font-bold text-foreground tabular-nums">
            {formatTime(timeLeft)}
          </span>

          {/* Mode label */}
          <span className={cn('text-sm font-medium mt-2', modeColors[mode])}>
            {modeLabels[mode]}
          </span>

          {/* Seconds indicator */}
          <div className="mt-3 flex items-center gap-1">
            {isRunning && (
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-ping" />
            )}
            <span className="text-xs text-muted-foreground">
              {isRunning ? (t.running || 'Running') : (t.paused || 'Paused')}
            </span>
          </div>
        </div>

        {/* Decorative ring */}
        <div 
          className={cn(
            'absolute inset-4 rounded-full border-2 border-dashed transition-all duration-500',
            isRunning ? 'border-primary/30 animate-spin' : 'border-border/30',
          )}
          style={{ animationDuration: '20s' }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={resetTimer}
          className="w-12 h-12 rounded-full"
        >
          <RotateCcw className="w-5 h-5" />
        </Button>

        <Button
          onClick={() => setIsRunning(!isRunning)}
          className={cn(
            'w-16 h-16 rounded-full btn-luxury',
            isRunning && 'bg-warning hover:bg-warning/90'
          )}
        >
          {isRunning ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6 ml-0.5" />
          )}
        </Button>

        <div className="w-12 h-12" /> {/* Spacer for symmetry */}
      </div>

      {/* Session progress */}
      <div className="mt-6 flex justify-center gap-2">
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={cn(
              'w-3 h-3 rounded-full transition-all duration-300',
              i <= (sessions % 4 || (sessions > 0 ? 4 : 0))
                ? 'bg-primary scale-110'
                : 'bg-secondary'
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default PomodoroTimer;

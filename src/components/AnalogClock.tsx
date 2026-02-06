import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const AnalogClock: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours() % 12;

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;

  return (
    <div className="glass-card rounded-2xl p-6 border border-border/50">
      <div className="relative w-48 h-48 mx-auto">
        {/* Clock face */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-card to-secondary border-4 border-border shadow-luxury">
          {/* Hour markers */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-full"
              style={{ transform: `rotate(${i * 30}deg)` }}
            >
              <div
                className={cn(
                  'absolute left-1/2 -translate-x-1/2',
                  i % 3 === 0 ? 'w-1 h-4 bg-primary' : 'w-0.5 h-2 bg-muted-foreground'
                )}
                style={{ top: '8px' }}
              />
            </div>
          ))}

          {/* Hour numbers */}
          {[12, 3, 6, 9].map((num, i) => {
            const positions = [
              { top: '12px', left: '50%', transform: 'translateX(-50%)' },
              { top: '50%', right: '12px', transform: 'translateY(-50%)' },
              { bottom: '12px', left: '50%', transform: 'translateX(-50%)' },
              { top: '50%', left: '12px', transform: 'translateY(-50%)' },
            ];
            return (
              <span
                key={num}
                className="absolute text-xs font-bold text-foreground"
                style={positions[i]}
              >
                {num}
              </span>
            );
          })}

          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary z-20 shadow-lg" />

          {/* Hour hand */}
          <div
            className="absolute top-1/2 left-1/2 origin-bottom -translate-x-1/2"
            style={{
              transform: `translateX(-50%) rotate(${hourDeg}deg)`,
              height: '50px',
              marginTop: '-50px',
            }}
          >
            <div className="w-2 h-full bg-foreground rounded-full shadow-md" />
          </div>

          {/* Minute hand */}
          <div
            className="absolute top-1/2 left-1/2 origin-bottom -translate-x-1/2"
            style={{
              transform: `translateX(-50%) rotate(${minuteDeg}deg)`,
              height: '65px',
              marginTop: '-65px',
            }}
          >
            <div className="w-1.5 h-full bg-primary rounded-full shadow-md" />
          </div>

          {/* Second hand */}
          <div
            className="absolute top-1/2 left-1/2 origin-bottom -translate-x-1/2 transition-transform"
            style={{
              transform: `translateX(-50%) rotate(${secondDeg}deg)`,
              height: '70px',
              marginTop: '-70px',
            }}
          >
            <div className="w-0.5 h-full bg-destructive rounded-full">
              <div className="w-2 h-2 rounded-full bg-destructive absolute -bottom-1 left-1/2 -translate-x-1/2" />
            </div>
          </div>
        </div>
      </div>

      {/* Digital time */}
      <div className="text-center mt-4">
        <span className="font-display text-2xl font-bold text-foreground tabular-nums">
          {time.toLocaleTimeString()}
        </span>
        <p className="text-sm text-muted-foreground mt-1">
          {time.toLocaleDateString(undefined, { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>
    </div>
  );
};

export default AnalogClock;

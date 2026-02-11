'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { Pause, X, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TimerWidget() {
  const { activeTimer, pauseTimer } = useStore();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!activeTimer) {
      setElapsed(0);
      return;
    }

    const interval = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - activeTimer.startTime) / 1000);
      setElapsed(elapsedSeconds);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeTimer]);

  if (!activeTimer) return null;

  const hours = Math.floor(elapsed / 3600);
  const minutes = Math.floor((elapsed % 3600) / 60);
  const seconds = elapsed % 60;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-8">
      <div className="flex items-center gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 shadow-lg">
        <Timer className="h-5 w-5 text-blue-600 animate-pulse" />
        <div className="flex-1">
          <div className="text-sm font-medium text-gray-900 truncate max-w-[200px]">
            {activeTimer.taskTitle}
          </div>
          <div className="text-2xl font-bold text-blue-600 tabular-nums">
            {hours > 0 && `${hours}:`}
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={pauseTimer}
            className="text-blue-600 hover:text-blue-700"
          >
            <Pause className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

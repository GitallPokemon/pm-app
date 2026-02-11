'use client';

import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';
import { Moon, Sun, Plus, Search } from 'lucide-react';
import { Input } from '@/components/ui/Input';

export function Header() {
  const { isDarkMode, toggleDarkMode } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Logo & Title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <span className="text-lg font-bold text-white">P</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">ProjectMaster</h1>
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search tasks, projects..."
              className="pl-10"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="primary" size="sm">
            <Plus className="mr-2 h-4 w-4" />
            New Task
          </Button>
          <Button variant="ghost" size="sm" onClick={toggleDarkMode}>
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </header>
  );
}

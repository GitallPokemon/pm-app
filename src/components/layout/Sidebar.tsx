'use client';

import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  Kanban,
  Folder,
  Tag,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Kanban', href: '/kanban', icon: Kanban },
  { name: 'Calendar', href: '/calendar', icon: Calendar },
  { name: 'Projects', href: '/projects', icon: Folder },
  { name: 'Tags', href: '/tags', icon: Tag },
];

export function Sidebar() {
  const pathname = usePathname();
  const { projects } = useStore();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-white">
      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant="ghost"
                className={cn(
                  'w-full justify-start gap-3',
                  isActive && 'bg-blue-50 text-blue-600'
                )}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </Button>
            </Link>
          );
        })}
      </nav>

      {/* Projects Section */}
      <div className="border-t border-gray-200 p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-700">Projects</h3>
          <Button variant="ghost" size="sm">
            <span className="text-lg">+</span>
          </Button>
        </div>
        <div className="space-y-1">
          {projects.slice(0, 5).map((project) => (
            <Button
              key={project.id}
              variant="ghost"
              className="w-full justify-start gap-2"
            >
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              <span className="truncate text-sm">{project.name}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="border-t border-gray-200 p-4">
        <Button variant="ghost" className="w-full justify-start gap-3">
          <Settings className="h-5 w-5" />
          Settings
        </Button>
      </div>
    </aside>
  );
}

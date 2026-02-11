'use client';

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { Task } from '@/types';
import {
  Calendar,
  Clock,
  Tag,
  MoreVertical,
  CheckCircle2,
  Circle,
  AlertCircle,
} from 'lucide-react';
import { cn, formatDate, getPriorityColor, getStatusColor } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
  onStatusChange?: (status: Task['status']) => void;
}

export function TaskCard({ task, onClick, onStatusChange }: TaskCardProps) {
  const priorityColors = {
    low: 'bg-blue-500',
    medium: 'bg-yellow-500',
    high: 'bg-orange-500',
    urgent: 'bg-red-500',
  };

  const statusIcons = {
    todo: Circle,
    'in-progress': Clock,
    done: CheckCircle2,
    blocked: AlertCircle,
  };

  const StatusIcon = statusIcons[task.status];

  return (
    <Card
      hover
      className="cursor-pointer transition-all hover:scale-[1.02]"
      onClick={onClick}
    >
      {/* Priority indicator */}
      <div
        className={cn(
          'absolute left-0 top-0 h-full w-1 rounded-l-lg',
          priorityColors[task.priority]
        )}
      />

      <div className="pl-3">
        {/* Header */}
        <div className="mb-2 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <StatusIcon
              className={cn('h-5 w-5', {
                'text-gray-400': task.status === 'todo',
                'text-blue-500': task.status === 'in-progress',
                'text-green-500': task.status === 'done',
                'text-red-500': task.status === 'blocked',
              })}
            />
            <h3 className="font-semibold text-gray-900">{task.title}</h3>
          </div>
          <Button variant="ghost" size="sm">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>

        {/* Description */}
        {task.description && (
          <p className="mb-3 text-sm text-gray-600 line-clamp-2">
            {task.description}
          </p>
        )}

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {task.tags.map((tag) => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-3">
            {task.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(task.dueDate)}</span>
              </div>
            )}
            {task.estimatedTime && (
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{Math.floor(task.estimatedTime / 60)}h</span>
              </div>
            )}
          </div>
          <Badge variant="primary" className="capitalize">
            {task.priority}
          </Badge>
        </div>

        {/* Subtasks progress */}
        {task.subtasks && task.subtasks.length > 0 && (
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Subtasks</span>
              <span>
                {task.subtasks.filter((st) => st.completed).length} /{' '}
                {task.subtasks.length}
              </span>
            </div>
            <div className="mt-1 h-2 w-full rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{
                  width: `${
                    (task.subtasks.filter((st) => st.completed).length /
                      task.subtasks.length) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

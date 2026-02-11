'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import type { Task, Priority, TaskStatus, Subtask } from '@/types';
import {
  Calendar,
  Clock,
  Tag,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Play,
  Pause,
  Timer,
  Link as LinkIcon,
} from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';
import { useStore } from '@/lib/store';

interface TaskDetailModalProps {
  task: Task;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updates: Partial<Task>) => void;
  onDelete: () => void;
}

export function TaskDetailModal({
  task,
  isOpen,
  onClose,
  onSave,
  onDelete,
}: TaskDetailModalProps) {
  const { startTimer, pauseTimer, activeTimer } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [priority, setPriority] = useState<Priority>(task.priority);
  const [dueDate, setDueDate] = useState(
    task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
  );
  const [estimatedTime, setEstimatedTime] = useState(
    task.estimatedTime ? Math.floor(task.estimatedTime / 60) : 0
  );
  const [tags, setTags] = useState(task.tags?.join(', ') || '');
  const [subtasks, setSubtasks] = useState<Subtask[]>(task.subtasks || []);
  const [newSubtask, setNewSubtask] = useState('');
  const [dependencies, setDependencies] = useState(task.dependencies || []);

  const isTimerActive = activeTimer?.taskId === task.id;

  const handleSave = () => {
    onSave({
      title,
      description: description || undefined,
      status,
      priority,
      dueDate: dueDate ? new Date(dueDate) : undefined,
      estimatedTime: estimatedTime ? estimatedTime * 60 : undefined,
      tags: tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
      subtasks,
      dependencies,
    });
    setIsEditing(false);
  };

  const handleAddSubtask = () => {
    if (!newSubtask.trim()) return;

    const subtask: Subtask = {
      id: crypto.randomUUID(),
      title: newSubtask,
      completed: false,
    };

    setSubtasks([...subtasks, subtask]);
    setNewSubtask('');
  };

  const handleToggleSubtask = (id: string) => {
    setSubtasks(
      subtasks.map((st) =>
        st.id === id ? { ...st, completed: !st.completed } : st
      )
    );
  };

  const handleDeleteSubtask = (id: string) => {
    setSubtasks(subtasks.filter((st) => st.id !== id));
  };

  const handleStartTimer = () => {
    startTimer(task.id, task.title);
  };

  const handlePauseTimer = () => {
    pauseTimer();
  };

  const completedSubtasks = subtasks.filter((st) => st.completed).length;
  const subtaskProgress =
    subtasks.length > 0 ? Math.round((completedSubtasks / subtasks.length) * 100) : 0;

  const priorityColors = {
    low: 'text-blue-600',
    medium: 'text-yellow-600',
    high: 'text-orange-600',
    urgent: 'text-red-600',
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Task' : 'Task Details'}
    >
      <div className="space-y-6">
        {/* Header with actions */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            {isEditing ? (
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-xl font-semibold"
              />
            ) : (
              <h2 className="text-2xl font-bold text-gray-900">{task.title}</h2>
            )}
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleSave}>
                  Save Changes
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={onDelete}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Description
          </label>
          {isEditing ? (
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <p className="text-gray-700">
              {task.description || 'No description provided'}
            </p>
          )}
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Status */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Status
            </label>
            {isEditing ? (
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
                <option value="blocked">Blocked</option>
              </select>
            ) : (
              <Badge variant="default" className="capitalize">
                {task.status}
              </Badge>
            )}
          </div>

          {/* Priority */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Priority
            </label>
            {isEditing ? (
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            ) : (
              <Badge
                variant="primary"
                className={cn('capitalize', priorityColors[task.priority])}
              >
                {task.priority}
              </Badge>
            )}
          </div>

          {/* Due Date */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Due Date
            </label>
            {isEditing ? (
              <Input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            ) : (
              <div className="flex items-center gap-2 text-gray-700">
                <Calendar className="h-4 w-4" />
                {task.dueDate ? formatDate(task.dueDate) : 'Not set'}
              </div>
            )}
          </div>

          {/* Estimated Time */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Estimated Time (hours)
            </label>
            {isEditing ? (
              <Input
                type="number"
                min="0"
                step="0.5"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(parseFloat(e.target.value) || 0)}
              />
            ) : (
              <div className="flex items-center gap-2 text-gray-700">
                <Clock className="h-4 w-4" />
                {task.estimatedTime ? `${Math.floor(task.estimatedTime / 60)}h` : 'Not set'}
              </div>
            )}
          </div>
        </div>

        {/* Tags */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Tags
          </label>
          {isEditing ? (
            <Input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="work, urgent, review (comma separated)"
            />
          ) : (
            <div className="flex flex-wrap gap-2">
              {task.tags && task.tags.length > 0 ? (
                task.tags.map((tag) => (
                  <Badge key={tag} variant="default">
                    {tag}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-gray-500">No tags</span>
              )}
            </div>
          )}
        </div>

        {/* Time Tracking */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">Time Tracking</h3>
            {isTimerActive ? (
              <Button variant="outline" size="sm" onClick={handlePauseTimer}>
                <Pause className="mr-2 h-4 w-4" />
                Pause Timer
              </Button>
            ) : (
              <Button variant="primary" size="sm" onClick={handleStartTimer}>
                <Play className="mr-2 h-4 w-4" />
                Start Timer
              </Button>
            )}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div>
              <span className="text-gray-600">Time Spent: </span>
              <span className="font-semibold text-gray-900">
                {task.timeSpent ? `${Math.floor(task.timeSpent / 60)}h ${task.timeSpent % 60}m` : '0h 0m'}
              </span>
            </div>
            {isTimerActive && activeTimer && (
              <div className="flex items-center gap-2 text-blue-600">
                <Timer className="h-4 w-4 animate-pulse" />
                <span>Timer running...</span>
              </div>
            )}
          </div>
        </div>

        {/* Subtasks */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">
              Subtasks ({completedSubtasks}/{subtasks.length})
            </h3>
            {subtasks.length > 0 && (
              <span className="text-sm text-gray-600">{subtaskProgress}% complete</span>
            )}
          </div>

          {/* Progress bar */}
          {subtasks.length > 0 && (
            <div className="mb-4 h-2 w-full rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{ width: `${subtaskProgress}%` }}
              />
            </div>
          )}

          {/* Subtask list */}
          <div className="space-y-2">
            {subtasks.map((subtask) => (
              <div
                key={subtask.id}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-3"
              >
                <button
                  onClick={() => handleToggleSubtask(subtask.id)}
                  className="flex-shrink-0"
                >
                  {subtask.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : (
                    <Circle className="h-5 w-5 text-gray-400" />
                  )}
                </button>
                <span
                  className={cn(
                    'flex-1',
                    subtask.completed && 'text-gray-500 line-through'
                  )}
                >
                  {subtask.title}
                </span>
                {isEditing && (
                  <button
                    onClick={() => handleDeleteSubtask(subtask.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Add subtask */}
          {isEditing && (
            <div className="mt-3 flex gap-2">
              <Input
                value={newSubtask}
                onChange={(e) => setNewSubtask(e.target.value)}
                placeholder="Add a subtask..."
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSubtask();
                  }
                }}
              />
              <Button variant="outline" onClick={handleAddSubtask}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Activity Log */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
          <h3 className="mb-3 text-sm font-semibold text-gray-900">Activity</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>Created: {new Date(task.createdAt).toLocaleString()}</div>
            <div>Last updated: {new Date(task.updatedAt).toLocaleString()}</div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

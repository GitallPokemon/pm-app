'use client';

import { useState, useMemo } from 'react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import type { Task } from '@/types';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  format,
  isSameMonth,
  isSameDay,
  isToday,
  startOfDay,
  addWeeks,
  subWeeks,
  startOfYear,
  endOfYear,
} from 'date-fns';

type ViewMode = 'month' | 'week' | 'day';

export default function CalendarPage() {
  const { tasks, addTask, updateTask } = useStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get tasks for a specific date
  const getTasksForDate = (date: Date) => {
    return tasks.filter((task) => {
      if (!task.dueDate) return false;
      return isSameDay(new Date(task.dueDate), date);
    });
  };

  // Calendar navigation
  const navigatePrevious = () => {
    if (viewMode === 'month') {
      setCurrentDate(subMonths(currentDate, 1));
    } else if (viewMode === 'week') {
      setCurrentDate(subWeeks(currentDate, 1));
    } else {
      setCurrentDate(addDays(currentDate, -1));
    }
  };

  const navigateNext = () => {
    if (viewMode === 'month') {
      setCurrentDate(addMonths(currentDate, 1));
    } else if (viewMode === 'week') {
      setCurrentDate(addWeeks(currentDate, 1));
    } else {
      setCurrentDate(addDays(currentDate, 1));
    }
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Generate calendar days for month view
  const monthDays = useMemo(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const calendarStart = startOfWeek(monthStart);
    const calendarEnd = endOfWeek(monthEnd);

    const days = [];
    let day = calendarStart;

    while (day <= calendarEnd) {
      days.push(day);
      day = addDays(day, 1);
    }

    return days;
  }, [currentDate]);

  // Generate week days for week view
  const weekDays = useMemo(() => {
    const weekStart = startOfWeek(currentDate);
    const days = [];

    for (let i = 0; i < 7; i++) {
      days.push(addDays(weekStart, i));
    }

    return days;
  }, [currentDate]);

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
  };

  const getViewTitle = () => {
    if (viewMode === 'month') {
      return format(currentDate, 'MMMM yyyy');
    } else if (viewMode === 'week') {
      const weekStart = startOfWeek(currentDate);
      const weekEnd = endOfWeek(currentDate);
      return `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d, yyyy')}`;
    } else {
      return format(currentDate, 'EEEE, MMMM d, yyyy');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
          <p className="mt-2 text-gray-600">
            View and manage your tasks by date
          </p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Task
        </Button>
      </div>

      {/* Calendar Controls */}
      <div className="flex items-center justify-between">
        {/* Navigation */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={navigatePrevious}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={goToToday}>
            Today
          </Button>
          <Button variant="outline" size="sm" onClick={navigateNext}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <h2 className="ml-4 text-xl font-semibold text-gray-900">
            {getViewTitle()}
          </h2>
        </div>

        {/* View Mode Selector */}
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'month' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('month')}
          >
            Month
          </Button>
          <Button
            variant={viewMode === 'week' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('week')}
          >
            Week
          </Button>
          <Button
            variant={viewMode === 'day' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('day')}
          >
            Day
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      {viewMode === 'month' && (
        <MonthView
          days={monthDays}
          currentDate={currentDate}
          getTasksForDate={getTasksForDate}
          onDateClick={handleDateClick}
        />
      )}

      {viewMode === 'week' && (
        <WeekView
          days={weekDays}
          getTasksForDate={getTasksForDate}
          onDateClick={handleDateClick}
        />
      )}

      {viewMode === 'day' && (
        <DayView
          date={currentDate}
          tasks={getTasksForDate(currentDate)}
          onTaskClick={(task) => {
            // Could open task edit modal here
          }}
        />
      )}

      {/* Task Modal */}
      {isModalOpen && (
        <TaskQuickAddModal
          initialDate={selectedDate}
          onClose={handleCloseModal}
          onSave={async (taskData) => {
            await addTask(taskData);
            handleCloseModal();
          }}
        />
      )}
    </div>
  );
}

interface MonthViewProps {
  days: Date[];
  currentDate: Date;
  getTasksForDate: (date: Date) => Task[];
  onDateClick: (date: Date) => void;
}

function MonthView({ days, currentDate, getTasksForDate, onDateClick }: MonthViewProps) {
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
        {weekDays.map((day) => (
          <div
            key={day}
            className="p-3 text-center text-sm font-semibold text-gray-700"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {days.map((day, idx) => {
          const dayTasks = getTasksForDate(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isDayToday = isToday(day);

          return (
            <div
              key={idx}
              onClick={() => onDateClick(day)}
              className={cn(
                'min-h-[120px] border-b border-r border-gray-200 p-2 transition-colors hover:bg-gray-50 cursor-pointer',
                !isCurrentMonth && 'bg-gray-50 text-gray-400',
                isDayToday && 'bg-blue-50'
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full text-sm',
                    isDayToday && 'bg-blue-600 font-bold text-white',
                    !isDayToday && isCurrentMonth && 'font-medium text-gray-900',
                    !isCurrentMonth && 'text-gray-400'
                  )}
                >
                  {format(day, 'd')}
                </span>
              </div>

              {/* Task indicators */}
              <div className="space-y-1">
                {dayTasks.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    className={cn(
                      'truncate rounded px-1.5 py-0.5 text-xs font-medium',
                      {
                        'bg-blue-100 text-blue-700': task.priority === 'low',
                        'bg-yellow-100 text-yellow-700': task.priority === 'medium',
                        'bg-orange-100 text-orange-700': task.priority === 'high',
                        'bg-red-100 text-red-700': task.priority === 'urgent',
                      }
                    )}
                  >
                    {task.title}
                  </div>
                ))}
                {dayTasks.length > 3 && (
                  <div className="text-xs text-gray-500">
                    +{dayTasks.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface WeekViewProps {
  days: Date[];
  getTasksForDate: (date: Date) => Task[];
  onDateClick: (date: Date) => void;
}

function WeekView({ days, getTasksForDate, onDateClick }: WeekViewProps) {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      {/* Day headers */}
      <div className="grid grid-cols-8 border-b border-gray-200 bg-gray-50">
        <div className="p-3"></div>
        {days.map((day) => (
          <div
            key={day.toString()}
            className="p-3 text-center"
          >
            <div className="text-sm font-semibold text-gray-700">
              {format(day, 'EEE')}
            </div>
            <div
              className={cn(
                'mt-1 flex h-8 w-8 items-center justify-center rounded-full mx-auto',
                isToday(day) && 'bg-blue-600 text-white font-bold',
                !isToday(day) && 'text-gray-900'
              )}
            >
              {format(day, 'd')}
            </div>
          </div>
        ))}
      </div>

      {/* Week grid with tasks */}
      <div className="max-h-[600px] overflow-y-auto">
        <div className="grid grid-cols-8">
          {/* Time column */}
          <div className="border-r border-gray-200">
            {hours.map((hour) => (
              <div
                key={hour}
                className="h-16 border-b border-gray-200 px-2 py-1 text-xs text-gray-500"
              >
                {format(new Date().setHours(hour, 0, 0, 0), 'ha')}
              </div>
            ))}
          </div>

          {/* Day columns */}
          {days.map((day) => {
            const dayTasks = getTasksForDate(day);
            return (
              <div
                key={day.toString()}
                onClick={() => onDateClick(day)}
                className="cursor-pointer border-r border-gray-200 hover:bg-gray-50"
              >
                {hours.map((hour) => (
                  <div
                    key={hour}
                    className="h-16 border-b border-gray-200 p-1"
                  >
                    {/* Could display tasks at specific times here */}
                  </div>
                ))}
                {/* Display all day tasks at the top */}
                {dayTasks.length > 0 && (
                  <div className="absolute top-0 left-0 right-0 space-y-1 p-1">
                    {dayTasks.slice(0, 2).map((task) => (
                      <div
                        key={task.id}
                        className={cn(
                          'truncate rounded px-1.5 py-0.5 text-xs font-medium',
                          {
                            'bg-blue-100 text-blue-700': task.priority === 'low',
                            'bg-yellow-100 text-yellow-700': task.priority === 'medium',
                            'bg-orange-100 text-orange-700': task.priority === 'high',
                            'bg-red-100 text-red-700': task.priority === 'urgent',
                          }
                        )}
                      >
                        {task.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface DayViewProps {
  date: Date;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

function DayView({ date, tasks, onTaskClick }: DayViewProps) {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="space-y-6">
      {/* Tasks list for the day */}
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Tasks for {format(date, 'MMMM d, yyyy')}
        </h3>

        {tasks.length === 0 ? (
          <div className="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
            <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-gray-500">No tasks scheduled for this day</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => onTaskClick(task)}
                className="flex items-center gap-3 rounded-lg border border-gray-200 p-4 transition-all hover:shadow-md cursor-pointer"
              >
                <div
                  className={cn('h-10 w-1 rounded-full', {
                    'bg-blue-500': task.priority === 'low',
                    'bg-yellow-500': task.priority === 'medium',
                    'bg-orange-500': task.priority === 'high',
                    'bg-red-500': task.priority === 'urgent',
                  })}
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{task.title}</h4>
                  {task.description && (
                    <p className="mt-1 text-sm text-gray-600">{task.description}</p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge variant="primary" className="capitalize">
                      {task.priority}
                    </Badge>
                    <Badge variant="default" className="capitalize">
                      {task.status}
                    </Badge>
                    {task.tags?.map((tag) => (
                      <Badge key={tag} variant="default">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hour-by-hour timeline */}
      <div className="rounded-lg border border-gray-200 bg-white">
        <div className="border-b border-gray-200 bg-gray-50 p-4">
          <h3 className="text-lg font-semibold text-gray-900">Timeline</h3>
        </div>
        <div className="max-h-[400px] overflow-y-auto">
          {hours.map((hour) => (
            <div
              key={hour}
              className="flex border-b border-gray-200 hover:bg-gray-50"
            >
              <div className="w-24 flex-shrink-0 border-r border-gray-200 p-3 text-sm text-gray-500">
                {format(new Date().setHours(hour, 0, 0, 0), 'h:00 a')}
              </div>
              <div className="flex-1 p-3">
                {/* Could display time-specific tasks here */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface TaskQuickAddModalProps {
  initialDate: Date | null;
  onClose: () => void;
  onSave: (task: Partial<Task>) => void;
}

function TaskQuickAddModal({ initialDate, onClose, onSave }: TaskQuickAddModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [dueDate, setDueDate] = useState(
    initialDate ? format(initialDate, 'yyyy-MM-dd') : ''
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSave({
      title,
      description: description || undefined,
      priority,
      status: 'todo',
      dueDate: dueDate ? new Date(dueDate) : undefined,
      tags: [],
    });
  };

  return (
    <Modal isOpen onClose={onClose} title="Quick Add Task">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description"
            rows={2}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Task['priority'])}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create Task
          </Button>
        </div>
      </form>
    </Modal>
  );
}

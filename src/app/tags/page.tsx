'use client';

import { useState, useMemo } from 'react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Tag, Plus, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function TagsPage() {
  const { tasks } = useStore();
  const [searchQuery, setSearchQuery] = useState('');

  // Extract all unique tags from tasks
  const allTags = useMemo(() => {
    const tagMap = new Map<string, number>();

    tasks.forEach((task) => {
      task.tags?.forEach((tag) => {
        tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
      });
    });

    return Array.from(tagMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [tasks]);

  // Filter tags based on search
  const filteredTags = allTags.filter((tag) =>
    tag.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get tasks for a specific tag
  const getTasksWithTag = (tagName: string) => {
    return tasks.filter((task) => task.tags?.includes(tagName));
  };

  // Color generator for tags (deterministic based on tag name)
  const getTagColor = (tagName: string) => {
    const colors = [
      'bg-blue-100 text-blue-700',
      'bg-green-100 text-green-700',
      'bg-purple-100 text-purple-700',
      'bg-pink-100 text-pink-700',
      'bg-orange-100 text-orange-700',
      'bg-cyan-100 text-cyan-700',
      'bg-indigo-100 text-indigo-700',
      'bg-yellow-100 text-yellow-700',
    ];

    // Simple hash function for consistent colors
    let hash = 0;
    for (let i = 0; i < tagName.length; i++) {
      hash = tagName.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tags</h1>
          <p className="mt-2 text-gray-600">
            Browse and manage your task tags
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          placeholder="Search tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Tags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{allTags.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Tagged Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">
              {tasks.filter((t) => t.tags && t.tags.length > 0).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Most Used
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-gray-900">
              {allTags[0] ? (
                <Badge variant="default" className={getTagColor(allTags[0].name)}>
                  {allTags[0].name} ({allTags[0].count})
                </Badge>
              ) : (
                <span className="text-sm text-gray-500">No tags yet</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tags List */}
      {filteredTags.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Tag className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-4 text-gray-500">
              {searchQuery
                ? 'No tags found matching your search'
                : 'No tags yet. Add tags to your tasks to see them here!'}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTags.map((tag) => {
            const tagTasks = getTasksWithTag(tag.name);
            const completedCount = tagTasks.filter((t) => t.status === 'done').length;
            const progress =
              tagTasks.length > 0
                ? Math.round((completedCount / tagTasks.length) * 100)
                : 0;

            return (
              <Card key={tag.name} hover>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="default" className={cn('text-base', getTagColor(tag.name))}>
                      #{tag.name}
                    </Badge>
                    <span className="text-sm text-gray-600">{tag.count} tasks</span>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Task breakdown */}
                  <div className="mb-3 flex gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-gray-900">
                        {tagTasks.filter((t) => t.status === 'todo').length}
                      </span>
                      <span className="ml-1 text-gray-600">to do</span>
                    </div>
                    <div>
                      <span className="font-semibold text-blue-600">
                        {tagTasks.filter((t) => t.status === 'in-progress').length}
                      </span>
                      <span className="ml-1 text-gray-600">in progress</span>
                    </div>
                    <div>
                      <span className="font-semibold text-green-600">
                        {completedCount}
                      </span>
                      <span className="ml-1 text-gray-600">done</span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs text-gray-600">
                      <span>Completion</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-full rounded-full bg-green-600 transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Recent tasks */}
                  <div className="mt-4 space-y-2">
                    <p className="text-xs font-medium text-gray-600">Recent tasks:</p>
                    {tagTasks.slice(0, 3).map((task) => (
                      <div
                        key={task.id}
                        className="truncate text-sm text-gray-700"
                      >
                        • {task.title}
                      </div>
                    ))}
                    {tagTasks.length > 3 && (
                      <p className="text-xs text-gray-500">
                        +{tagTasks.length - 3} more tasks
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

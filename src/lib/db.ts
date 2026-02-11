import Dexie, { type EntityTable } from 'dexie';
import type { Task, Project, Tag, TimeEntry } from '@/types';

// IndexedDB Database using Dexie
class PMDatabase extends Dexie {
  tasks!: EntityTable<Task, 'id'>;
  projects!: EntityTable<Project, 'id'>;
  tags!: EntityTable<Tag, 'id'>;
  timeEntries!: EntityTable<TimeEntry, 'id'>;

  constructor() {
    super('PMDatabase');

    this.version(1).stores({
      tasks: 'id, status, priority, projectId, *tags, dueDate, createdAt',
      projects: 'id, name, createdAt',
      tags: 'id, name',
      timeEntries: 'id, taskId, startTime, endTime',
    });
  }
}

export const db = new PMDatabase();

// Helper functions for database operations
export const dbHelpers = {
  // Tasks
  async getTasks() {
    return await db.tasks.toArray();
  },

  async getTask(id: string) {
    return await db.tasks.get(id);
  },

  async addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) {
    const id = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const now = new Date();

    return await db.tasks.add({
      ...task,
      id,
      createdAt: now,
      updatedAt: now,
    } as Task);
  },

  async updateTask(id: string, updates: Partial<Task>) {
    return await db.tasks.update(id, {
      ...updates,
      updatedAt: new Date(),
    });
  },

  async deleteTask(id: string) {
    return await db.tasks.delete(id);
  },

  async getTasksByStatus(status: string) {
    return await db.tasks.where('status').equals(status).toArray();
  },

  async getTasksByProject(projectId: string) {
    return await db.tasks.where('projectId').equals(projectId).toArray();
  },

  // Projects
  async getProjects() {
    return await db.projects.toArray();
  },

  async addProject(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) {
    const id = `project-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const now = new Date();

    return await db.projects.add({
      ...project,
      id,
      createdAt: now,
      updatedAt: now,
    } as Project);
  },

  // Tags
  async getTags() {
    return await db.tags.toArray();
  },

  async addTag(tag: Omit<Tag, 'id'>) {
    const id = `tag-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    return await db.tags.add({ ...tag, id } as Tag);
  },

  // Time Entries
  async getTimeEntries(taskId: string) {
    return await db.timeEntries.where('taskId').equals(taskId).toArray();
  },

  async startTimer(taskId: string) {
    const id = `time-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    return await db.timeEntries.add({
      id,
      taskId,
      startTime: new Date(),
      duration: 0,
    } as TimeEntry);
  },

  async stopTimer(id: string) {
    const entry = await db.timeEntries.get(id);
    if (!entry || entry.endTime) return;

    const endTime = new Date();
    const duration = Math.floor((endTime.getTime() - entry.startTime.getTime()) / 60000);

    return await db.timeEntries.update(id, {
      endTime,
      duration,
    });
  },
};

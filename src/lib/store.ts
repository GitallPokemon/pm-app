import { create } from 'zustand';
import type { Task, Project, Tag } from '@/types';
import { dbHelpers } from './db';

interface TimerState {
  taskId: string;
  taskTitle: string;
  startTime: number;
}

interface PMStore {
  // State
  tasks: Task[];
  projects: Project[];
  tags: Tag[];
  selectedProject: string | null;
  selectedTags: string[];
  view: 'list' | 'kanban' | 'calendar';
  isDarkMode: boolean;
  activeTimer: TimerState | null;

  // Actions
  loadTasks: () => Promise<void>;
  loadProjects: () => Promise<void>;
  loadTags: () => Promise<void>;

  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;

  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addTag: (tag: Omit<Tag, 'id'>) => Promise<void>;

  setSelectedProject: (projectId: string | null) => void;
  setSelectedTags: (tags: string[]) => void;
  setView: (view: 'list' | 'kanban' | 'calendar') => void;
  toggleDarkMode: () => void;

  startTimer: (taskId: string, taskTitle: string) => void;
  pauseTimer: () => void;
}

export const useStore = create<PMStore>((set, get) => ({
  // Initial State
  tasks: [],
  projects: [],
  tags: [],
  selectedProject: null,
  selectedTags: [],
  view: 'list',
  isDarkMode: false,
  activeTimer: null,

  // Load data from IndexedDB
  loadTasks: async () => {
    const tasks = await dbHelpers.getTasks();
    set({ tasks });
  },

  loadProjects: async () => {
    const projects = await dbHelpers.getProjects();
    set({ projects });
  },

  loadTags: async () => {
    const tags = await dbHelpers.getTags();
    set({ tags });
  },

  // Task operations
  addTask: async (task) => {
    await dbHelpers.addTask(task);
    await get().loadTasks();
  },

  updateTask: async (id, updates) => {
    await dbHelpers.updateTask(id, updates);
    await get().loadTasks();
  },

  deleteTask: async (id) => {
    await dbHelpers.deleteTask(id);
    await get().loadTasks();
  },

  // Project operations
  addProject: async (project) => {
    await dbHelpers.addProject(project);
    await get().loadProjects();
  },

  updateProject: async (id, updates) => {
    await dbHelpers.updateProject(id, updates);
    await get().loadProjects();
  },

  deleteProject: async (id) => {
    await dbHelpers.deleteProject(id);
    await get().loadProjects();
  },

  // Tag operations
  addTag: async (tag) => {
    await dbHelpers.addTag(tag);
    await get().loadTags();
  },

  // UI state
  setSelectedProject: (projectId) => set({ selectedProject: projectId }),
  setSelectedTags: (tags) => set({ selectedTags: tags }),
  setView: (view) => set({ view }),
  toggleDarkMode: () => {
    set((state) => {
      const newMode = !state.isDarkMode;
      // Apply dark mode class to document
      if (typeof window !== 'undefined') {
        if (newMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
      return { isDarkMode: newMode };
    });
  },

  // Timer operations
  startTimer: (taskId, taskTitle) => {
    set({
      activeTimer: {
        taskId,
        taskTitle,
        startTime: Date.now(),
      },
    });
  },

  pauseTimer: () => {
    const { activeTimer, updateTask } = get();
    if (activeTimer) {
      const elapsedMinutes = Math.floor((Date.now() - activeTimer.startTime) / 60000);
      // Update the task's time spent
      const task = get().tasks.find((t) => t.id === activeTimer.taskId);
      if (task) {
        const newTimeSpent = (task.timeSpent || 0) + elapsedMinutes;
        updateTask(activeTimer.taskId, { timeSpent: newTimeSpent });
      }
      set({ activeTimer: null });
    }
  },
}));

# ProjectMaster - Beautiful Project Management App

A feature-rich, modern project management application built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

### 🎯 Task Management
- **Todo List View**: Comprehensive task list with drag-and-drop reordering
- **Kanban Board**: Visual workflow management with drag-and-drop between columns
- **Calendar Views**: Month, week, and day views for scheduling
- **Task Details**: Full-featured task modal with all metadata

### ✨ Advanced Features
- **Time Tracking**: Built-in timer to track time spent on tasks
- **Subtasks**: Break down tasks into smaller, manageable pieces
- **Tags & Projects**: Organize tasks with tags and projects
- **Priority Levels**: Four priority levels (low, medium, high, urgent)
- **Status Tracking**: Todo, In Progress, Done, Blocked
- **Search & Filtering**: Find tasks quickly with search and filters
- **Due Dates**: Set and track task deadlines

### 🎨 Beautiful UI
- Modern, clean design with Tailwind CSS
- Smooth animations and transitions
- Responsive layout for all devices
- Color-coded priority indicators
- Progress tracking with visual bars
- Hover effects and interactive elements

### 💾 Data Persistence
- Offline-first with IndexedDB (Dexie.js)
- All data stored locally in your browser
- No backend required (ready for API integration)
- Instant performance

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand
- **Database**: IndexedDB with Dexie.js
- **Drag & Drop**: @dnd-kit
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the app.

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Dashboard
│   ├── tasks/             # Task list view
│   ├── kanban/            # Kanban board view
│   ├── calendar/          # Calendar views
│   ├── projects/          # Projects page
│   ├── tags/              # Tags page
│   └── api/               # API routes (ready for backend)
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   ├── tasks/             # Task-specific components
│   └── layout/            # Layout components
├── lib/                   # Utilities and helpers
│   ├── db.ts             # IndexedDB configuration
│   ├── store.ts          # Zustand state management
│   └── utils.ts          # Utility functions
└── types/                # TypeScript type definitions
```

## Features Walkthrough

### Dashboard
- Overview of all tasks with statistics
- Completion rate tracking
- Quick stats (total, in progress, completed, etc.)
- Recent activity feed

### Tasks View
- Full task list with inline editing
- Drag-and-drop to reorder
- Quick status changes
- Search and filter by status/priority
- Create and edit tasks with rich modal

### Kanban Board
- Four columns: To Do, In Progress, Done, Blocked
- Drag tasks between columns
- Visual task cards with metadata
- Quick add tasks to specific columns

### Calendar
- Month, week, and day views
- View tasks by due date
- Quick add tasks from any date
- Timeline view for day planning

### Time Tracking
- Start/pause timer for any task
- Floating timer widget shows active timer
- Automatic time logging
- Compare estimated vs actual time

### Projects & Tags
- Organize tasks into projects
- Track project progress
- Color-coded projects
- Tag-based filtering and organization

## Usage Tips

1. **Create a Project**: Start by creating a project to organize your tasks
2. **Add Tasks**: Use the "New Task" button in the header or on any page
3. **Set Priorities**: Always set priority levels to focus on what matters
4. **Use Tags**: Tag tasks with keywords for easy filtering
5. **Track Time**: Start the timer when working on a task
6. **Subtasks**: Break down complex tasks into smaller steps
7. **Calendar View**: Plan your week by reviewing tasks in calendar view
8. **Kanban Board**: Visualize your workflow and move tasks through stages

## Development

This project was built with [Claude Code](https://claude.com/claude-code).

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deploy on Vercel

The easiest way to deploy this app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Future Enhancements

- [ ] Backend API integration with user authentication
- [ ] Team collaboration features
- [ ] File attachments
- [ ] Task dependencies graph visualization
- [ ] Recurring tasks
- [ ] Email/push notifications
- [ ] Mobile app (React Native)
- [ ] Complete dark mode theme
- [ ] Export/import data (JSON, CSV)
- [ ] Analytics dashboard with charts
- [ ] AI-powered task suggestions
- [ ] Integration with Google Calendar, Slack, etc.

## License

MIT License - feel free to use this project however you'd like.

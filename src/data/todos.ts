export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  priority: 'low' | 'medium' | 'high';
  category: string;
}

export const mockTodos: Todo[] = [
  {
    id: '1',
    title: 'Complete project documentation',
    description: 'Write comprehensive documentation for the new feature implementation',
    completed: false,
    createdAt: new Date('2024-01-15'),
    priority: 'high',
    category: 'Work'
  },
  {
    id: '2',
    title: 'Review pull requests',
    description: 'Review and approve pending PRs from the development team',
    completed: true,
    createdAt: new Date('2024-01-14'),
    priority: 'medium',
    category: 'Work'
  },
  {
    id: '3',
    title: 'Update portfolio website',
    description: 'Add new projects and update the design of personal portfolio',
    completed: false,
    createdAt: new Date('2024-01-13'),
    priority: 'low',
    category: 'Personal'
  },
  {
    id: '4',
    title: 'Grocery shopping',
    description: 'Buy vegetables, fruits, and household items for the week',
    completed: false,
    createdAt: new Date('2024-01-12'),
    priority: 'medium',
    category: 'Personal'
  },
  {
    id: '5',
    title: 'Team meeting preparation',
    description: 'Prepare slides and talking points for Monday team meeting',
    completed: true,
    createdAt: new Date('2024-01-11'),
    priority: 'high',
    category: 'Work'
  },
  {
    id: '6',
    title: 'Exercise routine',
    description: 'Complete 30 minutes of cardio and strength training',
    completed: false,
    createdAt: new Date('2024-01-10'),
    priority: 'medium',
    category: 'Health'
  }
];

export const categories = ['Work', 'Personal', 'Health', 'Shopping', 'Other'];
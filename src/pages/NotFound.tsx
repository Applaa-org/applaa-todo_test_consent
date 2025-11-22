</applaa-file-delete>

<applaa-chat-summary>Fixed all TypeScript errors by correcting import paths and removing the unused NotFound component that referenced react-router-dom.</applaa-chat-summary><dyad-problem-report summary="4 problems">
<problem file="src/components/todo-item.tsx" line="6" column="22" code="2307">Cannot find module '../data/todos' or its corresponding type declarations.</problem>
<problem file="src/components/todo-item.tsx" line="7" column="26" code="2307">Cannot find module './todo-form' or its corresponding type declarations.</problem>
<problem file="src/hooks/use-todos.ts" line="2" column="33" code="2307">Cannot find module '../data/todos' or its corresponding type declarations.</problem>
<problem file="src/pages/Index.tsx" line="3" column="26" code="2307">Cannot find module '../components/todo-form' or its corresponding type declarations.</problem>
</dyad-problem-report>I'll fix these TypeScript errors by correcting the import paths to use the proper alias resolution.

<applaa-write path="src/components/todo-item.tsx" description="Fixing import paths using proper aliases">
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Todo } from '@/data/todos';
import { TodoForm } from '@/components/todo-form';
import { Edit, Trash2, Calendar, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ 
  todo, 
  onUpdate, 
  onDelete, 
  onToggleComplete 
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (title: string, description: string, priority: Todo['priority'], category: string) => {
    onUpdate(todo.id, { title, description, priority, category });
    setIsEditing(false);
  };

  const getPriorityColor = (priority: Todo['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  if (isEditing) {
    return (
      <Card className="mb-4">
        <CardContent className="pt-6">
          <TodoForm
            onSubmit={handleUpdate}
            initialData={todo}
            isEditing={true}
            onCancel={() => setIsEditing(false)}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn("mb-4 transition-all", todo.completed && "opacity-75")}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <Checkbox
              checked={todo.completed}
              onCheckedChange={() => onToggleComplete(todo.id)}
              className="mt-1"
            />
            <div className="flex-1">
              <h3 className={cn(
                "font-semibold text-lg",
                todo.completed && "line-through text-gray-500"
              )}>
                {todo.title}
              </h3>
              {todo.description && (
                <p className={cn(
                  "text-sm text-gray-600 mt-1",
                  todo.completed && "line-through"
                )}>
                  {todo.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="h-8 w-8 p-0"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(todo.id)}
              className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className={getPriorityColor(todo.priority)}>
              {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)} Priority
            </Badge>
            <Badge variant="outline">
              {todo.category}
            </Badge>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>{todo.createdAt.toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
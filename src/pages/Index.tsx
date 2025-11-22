import React, { useState, useMemo } from 'react';
import { Header } from '@/components/header';
import { TodoForm } from '@/components/todo-form';
import { TodoItem } from '@/components/todo-item';
import { TodoStats } from '@/components/todo-stats';
import { TodoFilters } from '@/components/todo-filters';
import { useTodos } from '@/hooks/use-todos';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { showSuccess, showError } from '@/utils/toast';

const Index: React.FC = () => {
  const {
    todos,
    loading,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    clearCompleted,
    getTodosByFilter,
    getStats
  } = useTodos();

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [category, setCategory] = useState('all');

  const stats = getStats();
  const hasCompleted = stats.completed > 0;

  // Filter and search logic
  const filteredTodos = useMemo(() => {
    let filtered = getTodosByFilter(filter);

    if (category !== 'all') {
      filtered = filtered.filter(todo => todo.category === category);
    }

    if (searchTerm) {
      filtered = filtered.filter(todo => 
        todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        todo.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [todos, filter, category, searchTerm, getTodosByFilter]);

  const categories = useMemo(() => {
    const cats = new Set(todos.map(todo => todo.category));
    return Array.from(cats).sort();
  }, [todos]);

  const handleAddTodo = (title: string, description: string, priority: 'low' | 'medium' | 'high', cat: string) => {
    try {
      addTodo(title, description, priority, cat);
      showSuccess('Todo added successfully!');
    } catch (error) {
      showError('Failed to add todo');
    }
  };

  const handleUpdateTodo = (id: string, updates: any) => {
    try {
      updateTodo(id, updates);
      showSuccess('Todo updated successfully!');
    } catch (error) {
      showError('Failed to update todo');
    }
  };

  const handleDeleteTodo = (id: string) => {
    try {
      deleteTodo(id);
      showSuccess('Todo deleted successfully!');
    } catch (error) {
      showError('Failed to delete todo');
    }
  };

  const handleToggleComplete = (id: string) => {
    toggleComplete(id);
  };

  const handleClearCompleted = () => {
    try {
      clearCompleted();
      showSuccess('Completed todos cleared!');
    } catch (error) {
      showError('Failed to clear completed todos');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Manage Your Tasks
          </h1>
          <p className="text-xl text-gray-600">
            Stay organized and boost your productivity
          </p>
        </div>

        {/* Stats Section */}
        <TodoStats 
          total={stats.total}
          completed={stats.completed}
          active={stats.active}
        />

        {/* Add Todo Form */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Add New Task</h2>
          <TodoForm onSubmit={handleAddTodo} />
        </div>

        {/* Filters and Search */}
        <TodoFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filter={filter}
          onFilterChange={setFilter}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          onClearCompleted={handleClearCompleted}
          hasCompleted={hasCompleted}
        />

        {/* Todo List */}
        <div className="space-y-4">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchTerm || category !== 'all' || filter !== 'all' 
                  ? 'No tasks match your filters' 
                  : 'No tasks yet'}
              </h3>
              <p className="text-gray-600">
                {searchTerm || category !== 'all' || filter !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'Add your first task to get started!'}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={handleUpdateTodo}
                onDelete={handleDeleteTodo}
                onToggleComplete={handleToggleComplete}
              />
            ))
          )}
        </div>
      </main>

      <footer className="mt-16">
        <MadeWithApplaa />
      </footer>
    </div>
  );
};

export default Index;
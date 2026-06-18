import { useState, useMemo, useEffect } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import useTheme from './hooks/useTheme';
import { sampleTasks } from './utils/sampleTasks';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import TaskForm from './components/TaskForm';
import TaskStats from './components/TaskStats';
import TaskFilters from './components/TaskFilters';
import TaskItem from './components/TaskItem';

export default function App() {
  const [tasks, setTasks] = useLocalStorage('tasks', null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    if (tasks === null) {
      setTasks(sampleTasks);
    }
  }, [tasks, setTasks]);

  const safeTasks = tasks || [];

  const counts = useMemo(() => ({
    total: safeTasks.length,
    completed: safeTasks.filter(t => t.completed).length,
    active: safeTasks.filter(t => !t.completed).length,
  }), [safeTasks]);

  const filteredTasks = useMemo(() => {
    let result = safeTasks;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t => t.title.toLowerCase().includes(q));
    }

    if (filter === 'active') {
      result = result.filter(t => !t.completed);
    } else if (filter === 'completed') {
      result = result.filter(t => t.completed);
    }

    return result;
  }, [safeTasks, search, filter]);

  const handleAdd = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTasks(prev => [...prev, newTask]);
  };

  const handleToggle = (id) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const handleEdit = (id, title) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, title } : t
    ));
  };

  const handleDelete = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  if (tasks === null) {
    return null;
  }

  return (
    <div className={`min-h-screen bg-bg-light dark:bg-bg-dark transition-colors duration-300`}>
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
        <Header theme={theme} toggleTheme={toggleTheme} />

        <TaskForm onAdd={handleAdd} />
        <SearchBar value={search} onChange={setSearch} />

        <TaskStats {...counts} />
        <TaskFilters filter={filter} setFilter={setFilter} counts={counts} />

        {filteredTasks.length === 0 ? (
          <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-8 text-center">
            <p className="text-muted-light dark:text-muted-dark">
              {search ? 'No tasks match your search.' : filter === 'completed' ? 'No completed tasks yet.' : filter === 'active' ? 'No active tasks. Great job!' : 'No tasks yet. Add one above!'}
            </p>
          </div>
        ) : (
          <div>
            {filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {filteredTasks.length > 0 && (
          <p className="text-center text-sm text-muted-light dark:text-muted-dark mt-6">
            Showing {filteredTasks.length} of {counts.total} tasks
          </p>
        )}
      </div>
    </div>
  );
}

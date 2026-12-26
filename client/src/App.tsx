import { useEffect, useState } from 'react';
import { fetchTasks, createTask } from './api';
import { Task } from './types';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTasks()
      .then(setTasks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (title: string) => {
    const created = await createTask(title);
    setTasks((prev) => [...prev, created]);
  };

  return (
    <main style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Список задач</h1>
      <TaskForm onCreate={handleCreate} />
      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && <TaskList tasks={tasks} />}
    </main>
  );
}

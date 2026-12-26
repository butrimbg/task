import { Task } from './types';

const API_URL = '/api/items';

export async function fetchTasks(): Promise<Task[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Ошибка загрузки');
  return res.json();
}

export async function createTask(title: string): Promise<Task> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error('Ошибка создания');
  return res.json();
}

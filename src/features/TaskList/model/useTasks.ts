import { useCallback, useMemo, useState } from 'react';

import type { Task } from 'entities/task/model/types';

export type Filter = 'all' | 'completed' | 'incomplete';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'title1', completed: true },
    { id: '2', title: 'title2', completed: false },
    { id: '3', title: 'title3', completed: true },
  ]);
  const [filter, setFilter] = useState<Filter>('all');

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === 'completed') return task.completed;
      if (filter === 'incomplete') return !task.completed;
      return true;
    });
  }, [tasks, filter]);

  const removeTask = useCallback((id: string) => {
    setTasks((tasks) => tasks.filter((task) => task.id !== id));
  }, []);

  return { tasks: filteredTasks, filter, setFilter, removeTask };
}

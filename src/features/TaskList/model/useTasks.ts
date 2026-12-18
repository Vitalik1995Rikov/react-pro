import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useGetTasksQuery } from 'entities/task/api/tasksApi';

import type { Task } from 'entities/task/model/types';

export type Filter = 'all' | 'completed' | 'incomplete';

export function useTasks() {
  const { data, isLoading, isError, refetch } = useGetTasksQuery();
  const [tasks, setTasks] = useState<Task[]>([]);
  const initialized = useRef(false);
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    if (data === undefined || initialized.current) return;

    initialized.current = true;
    // Копируем один раз, чтобы удалённые локально задачи не восстанавливались.
    setTasks(data.map((task) => ({ ...task })));
  }, [data]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === 'completed') return task.completed;
      if (filter === 'incomplete') return !task.completed;
      return true;
    });
  }, [tasks, filter]);

  const removeTask = useCallback((id: number) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }, []);

  return { tasks: filteredTasks, filter, setFilter, removeTask, isLoading, isError, refetch };
}

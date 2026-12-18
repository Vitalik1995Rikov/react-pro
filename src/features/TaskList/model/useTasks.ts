import { useCallback, useMemo, useState } from 'react';

import { useGetTasksQuery } from 'entities/task/api/tasksApi';

import type { Task } from 'entities/task/model/types';

export type Filter = 'all' | 'completed' | 'incomplete';

export function useTasks() {
  const { data, isLoading, isError, refetch } = useGetTasksQuery();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [previousData, setPreviousData] = useState<Task[] | undefined>(undefined);
  const [filter, setFilter] = useState<Filter>('all');

  // Copy a new server response once, preserving local edits between renders.
  if (data !== previousData) {
    setPreviousData(data);
    setTasks(data ? data.map((task) => ({ ...task })) : []);
  }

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

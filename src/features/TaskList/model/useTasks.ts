import { useCallback, useMemo, useState } from 'react';

import { useGetTasksQuery } from 'entities/task/api/tasksApi';

import type { Task } from 'entities/task/model/types';

const emptyTasks: Task[] = [];

export type Filter = 'all' | 'completed' | 'incomplete';

export function useTasks() {
  const { data: tasks = emptyTasks, isLoading, isError, refetch } = useGetTasksQuery();
  const [removedIds, setRemovedIds] = useState<number[]>([]);
  const [filter, setFilter] = useState<Filter>('all');

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (removedIds.includes(task.id)) return false;
      if (filter === 'completed') return task.completed;
      if (filter === 'incomplete') return !task.completed;
      return true;
    });
  }, [tasks, filter, removedIds]);

  const removeTask = useCallback((id: number) => {
    setRemovedIds((ids) => [...ids, id]);
  }, []);

  return { tasks: filteredTasks, filter, setFilter, removeTask, isLoading, isError, refetch };
}

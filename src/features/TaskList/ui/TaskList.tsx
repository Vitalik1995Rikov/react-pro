import TaskCard from 'entities/task/ui/TaskCard';

import type { Task } from 'entities/task/model/types';

type TaskListProps = {
  tasks: Task[];
  onRemove: (id: string) => void;
};

export const TaskList = ({ tasks, onRemove }: TaskListProps) => {
  return tasks.map((task) => {
    return (
      <div key={task.id}>
        <TaskCard title={task.title} completed={task.completed} />
        <button onClick={() => onRemove(task.id)}>Удалить</button>
      </div>
    );
  });
};

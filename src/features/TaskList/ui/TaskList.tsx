import TaskCard from 'entities/task/ui/TaskCard';
import { useTasks } from '../model/useTasks';

export const TaskList = () => {
  const { tasks } = useTasks([
    { id: '1', title: 'title1', completed: true },
    { id: '2', title: 'title2', completed: false },
    { id: '3', title: 'title3', completed: true },
  ]);

  return tasks.map((task) => {
    return <TaskCard key={task.id} title={task.title} completed={task.completed} />;
  });
};

import { useTasks } from 'features/TaskList/model/useTasks';
import { TaskList } from 'features/TaskList/ui/TaskList';
import styles from './TaskWidget.module.css';

export const TaskWidget = () => {
  const { tasks, filter, setFilter, removeTask } = useTasks([
    { id: '1', title: 'title1', completed: true },
    { id: '2', title: 'title2', completed: false },
    { id: '3', title: 'title3', completed: true },
  ]);

  return (
    <section className={styles.widget} aria-label="Список задач">
      <div className={styles.filters}>
        <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          Все
        </button>
        <button aria-pressed={filter === 'completed'} onClick={() => setFilter('completed')}>
          Выполненные
        </button>
        <button aria-pressed={filter === 'incomplete'} onClick={() => setFilter('incomplete')}>
          Невыполненные
        </button>
      </div>
      {tasks.length ? <TaskList tasks={tasks} onRemove={removeTask} /> : <p>Задач нет</p>}
    </section>
  );
};

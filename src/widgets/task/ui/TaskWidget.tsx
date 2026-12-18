import { useTasks } from 'features/TaskList/model/useTasks';
import { TaskList } from 'features/TaskList/ui/TaskList';
import styles from './TaskWidget.module.css';

export const TaskWidget = () => {
  const { tasks, filter, setFilter, removeTask, isLoading, isError, refetch } = useTasks();

  if (isLoading) return <p role="status">Загрузка задач…</p>;
  if (isError) {
    return (
      <div role="alert">
        <p>Не удалось загрузить задачи.</p>
        <button onClick={() => refetch()}>Повторить</button>
      </div>
    );
  }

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

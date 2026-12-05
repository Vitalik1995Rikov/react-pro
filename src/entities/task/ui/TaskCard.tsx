import styles from './TaskCard.module.css';

type TaskCardProps = { title: string; completed: boolean};

export default function TaskCard({ title, completed }: TaskCardProps) {
  return (
    <article className={styles.card}>
      <h3>{title}</h3>
      <span>{completed ? 'Выполнено' : 'Не выполнено'}</span>
    </article>
  );
}

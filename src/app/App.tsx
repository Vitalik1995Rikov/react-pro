import { TaskPage } from 'pages/tasks/ui/TaskPage';
import { ClickTimer } from 'features/refExamples/ClickTimer';
import { PreviousInput } from 'features/refExamples/PreviousInput';

function App() {
  return (
    <>
      <ClickTimer />
      <PreviousInput />
      <TaskPage />
    </>
  );
}

export default App;

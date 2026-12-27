import { TaskPage } from 'pages/tasks/ui/TaskPage';
import { ClickTimer } from 'features/refExamples/ClickTimer';
import { PreviousInput } from 'features/refExamples/PreviousInput';
import { FocusTracker } from 'features/refExamples/FocusTracker';

function App() {
  return (
    <>
      <ClickTimer />
      <PreviousInput />
      <FocusTracker />
      <TaskPage />
    </>
  );
}

export default App;

import { useEffect, useRef, useState } from 'react';

export function PreviousInput() {
  const [value, setValue] = useState('');
  const previousValueRef = useRef('');

  useEffect(() => {
    previousValueRef.current = value;
  }, [value]);

  return (
    <div>
      <label>
        Введите текст:
        <input value={value} onChange={(event) => setValue(event.target.value)} />
      </label>
      {/* eslint-disable-next-line*/}
      <p>Предыдущее значение: {previousValueRef.current}</p>
    </div>
  );
}

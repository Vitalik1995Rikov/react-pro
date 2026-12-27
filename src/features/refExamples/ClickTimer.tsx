import { useRef } from 'react';

interface ClickData {
  startTime: number | null;
  clickCount: number;
}

export function ClickTimer() {
  const clickDataRef = useRef<ClickData>({
    startTime: null,
    clickCount: 0,
  });

  function handleClick() {
    const now = Date.now();
    const data = clickDataRef.current;
    data.clickCount += 1;

    if (data.startTime === null) {
      data.startTime = now;
      return;
    }

    console.log(
      `С первого клика прошло: ${now - data.startTime} мс. Всего кликов: ${data.clickCount}`,
    );
  }

  return (
    <button type="button" onClick={handleClick}>
      ClickTimer — нажми меня
    </button>
  );
}

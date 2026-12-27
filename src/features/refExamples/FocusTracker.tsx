import { useRef, type FocusEvent } from 'react';

export function FocusTracker() {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const secondInputRef = useRef<HTMLInputElement>(null);
  const transitionCountRef = useRef(0);

  function handleFocus(event: FocusEvent<HTMLInputElement>) {
    const otherInput =
      event.currentTarget === firstInputRef.current
        ? secondInputRef.current
        : firstInputRef.current;

    if (otherInput !== null && event.relatedTarget === otherInput) {
      transitionCountRef.current += 1;
      console.log(`Переходов фокуса между полями: ${transitionCountRef.current}`);
    }
  }

  return (
    <div>
      <label>
        Первое поле:
        <input ref={firstInputRef} onFocus={handleFocus} />
      </label>
      <label>
        Второе поле:
        <input ref={secondInputRef} onFocus={handleFocus} />
      </label>
      <button type="button" onClick={() => firstInputRef.current?.focus()}>
        Сфокусировать на первом
      </button>
    </div>
  );
}

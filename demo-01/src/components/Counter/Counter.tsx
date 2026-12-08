import { useCallback, useState } from 'react';

type CounterProps = { step?: number; };
export default function Counter({ step = 1 }: CounterProps) {

  const [count, setCount] = useState(0);

  // ↓ Méthode mémorisé avec un useCallback
  const handleIncr = useCallback(() => {
    console.log(`${count} / ${step}`);
    setCount(count => count + step);
  }, [step]);

  return (
    <div>
      <p>{count}</p>
      <button onClick={handleIncr}>+ {step}</button>
      <button onClick={() => setCount(0)}>Reset</button>
      {/* ↑ La méthode du bouton "reset" est automatiquement mémorisé si le react compiler est activé */}
    </div>
  );
}
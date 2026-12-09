import { useState } from 'react';

type CounterProps = {
  step?: number;
};
export default function Counter({ step = 1 }: CounterProps) {

  const [count, setCount] = useState(0);

  const handleIncr = () => {
    setCount(c => c + step);
  }

  return (
    <div>
      <p>Compteur : {count}</p>
      <button onClick={handleIncr}>+ {step}</button>
    </div>
  )
}
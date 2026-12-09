import { useState } from 'react';
import { round } from '../../helpers/round.helper';

type CounterProps = {
  step?: number;
};
export default function Counter({ step = 1 }: CounterProps) {

  const [count, setCount] = useState(0);

  const handleIncr = () => {
    setCount(c => round(c + step, 2));
  };

  return (
    <div>
      <p>Compteur : {count}</p>
      <button onClick={handleIncr}>+ {step}</button>
    </div>
  );
}
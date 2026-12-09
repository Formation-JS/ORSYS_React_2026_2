import { getToday } from '../../helpers/date.helper';

export default function DateOfDay() {

  const date = getToday();

  return (
    <p>Nous sommes le {date.toLocaleDateString('fr-fr', { dateStyle: 'long' })}</p>
  );

}
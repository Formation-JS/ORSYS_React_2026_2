import './App.css';
import Counter from './componants/Counter/Counter';
import DateOfDay from './componants/DateOfDay/DateOfDay';
import AuthorStatsRequester from './componants/Requester/AuthorStatsRequester';
import Header from './ui/Header/Header';

function App() {

  return (
    <>
      <Header />

      <DateOfDay />
      <br/>
      <Counter />
      <Counter step={0.1} />
      <br/> 
      <AuthorStatsRequester />
    </>
  );
}

export default App;

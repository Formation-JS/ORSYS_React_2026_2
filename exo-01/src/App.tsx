import './App.css'
import PostFrom from './components/Post/PostForm';
import PostStatsRequester from './components/Stats/PostStats';

function App() {

  return (
    <>
      <h1>Correction de l'exercice</h1>
      <h2>Statistique</h2>
      <PostStatsRequester />

      <h2>Formulaire</h2>
      <PostFrom />


    </>
  )
}

export default App

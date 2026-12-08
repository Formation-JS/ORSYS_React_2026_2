import './App.css'
import PostForm from './components/Post/PostForm';
import PostPanel from './features/Post/PostPanel';
import StatsPanel from './features/Stats/StatsPanel';

function App() {

  return (
    <>
      <h1>Correction de l'exercice</h1>
      <br/>

      <h2>Statistique</h2>
      <StatsPanel />
      <br/>

      <h2>Formulaire</h2>
      <PostForm />
      <br/>

      <h2>Liste des articles</h2>
      <PostPanel />
    </>
  )
}

export default App

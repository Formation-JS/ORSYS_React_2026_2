import './App.css'
import Header from './ui/Header/Header';
import Counter from './components/Counter/Counter';
import ProductForm from './components/Product/ProductForm';


function App() {

  return (
    <>
      <Header />
      <h1>Demo</h1>
      <h2>State</h2>
      <Counter />

      <h2>Formulaire</h2>
      <ProductForm />
    </>
  )
}

export default App

import './App.css'
import Header from './ui/Header/Header';
import Counter from './components/Counter/Counter';
import ProductDemo from './features/Product/ProductDemo';


function App() {

  return (
    <>
      <Header />
      <h1>Demo</h1>
      <Counter />
      <hr/>

      <ProductDemo />
    </>
  )
}

export default App

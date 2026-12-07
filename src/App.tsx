import './App.css'
import Header from './ui/Header/Header';
import products from './components/Product/mock-data.json';
import ProductTable from './components/Product/ProductTable';
import type { Product } from './@types/product';
import Counter from './components/Counter/Counter';


function App() {

  return (
    <>
      <Header />
      <ProductTable products={products as Product[]} />
      <hr/>
      <Counter />
    </>
  )
}

export default App

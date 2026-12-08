import { useState } from 'react';
import ProductForm from '../../components/Product/ProductForm';
import type { Product, ProductData } from '../../@types/product';
import ProductTable from '../../components/Product/ProductTable';
import { nanoid } from 'nanoid';


export default function ProductDemo() {

  const [products, setProducts] = useState<Product[]>([]);

  const handleProductSubmit = (data: ProductData) => {
    const productToAdd: Product = {
      ...data,
      id: nanoid()
    };

    setProducts(products => [...products, productToAdd]);
  };

  const handleProductDelete = (id: string) => {
    setProducts(products => products.filter(product => product.id !== id));
  };

  return (
    <>
      <h2>Gestion de produit</h2>

      <h3>Formulaire d'ajout</h3>
      <ProductForm onProductSubmit={handleProductSubmit} />

      <h3>Liste de produits</h3>
      <ProductTable products={products} onProductDelete={handleProductDelete} />
    </>
  );
}
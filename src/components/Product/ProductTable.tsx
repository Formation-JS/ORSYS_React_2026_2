import type { Product } from '../../@types/product';

type ProductTableProps = {
  products: Product[];
};
export default function ProductTable({ products }: ProductTableProps) {

  return (
    <table>
      <ProductTableHeader />
      <tbody>
        {products.map(product => <ProductTableRow key={product.id} {...product} />)}
      </tbody>
    </table>
  );
}

const ProductTableHeader = () => (
  <thead>
    <tr>
      <th>Nom</th>
      <th>Desc</th>
      <th>Prix</th>
      <th>Promo</th>
      <th>Categorie</th>
    </tr>
  </thead>
);

type ProductTableRowProps = Product & {};
function ProductTableRow({ id, name, desc, price, onSale, categorie }: ProductTableRowProps) {

  return (
    <tr>
      <td>{name}</td>
      <td>{desc?.slice(0, 20) ?? 'N/A'}</td>
      <td>{price.toLocaleString('fr-fr', { style: 'currency', currency: 'EUR' })}</td>
      <td>{onSale ? 'Oui' : 'Non'}</td>
      <td>{categorie}</td>
    </tr>
  );
}
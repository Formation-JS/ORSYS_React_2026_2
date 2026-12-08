import type { Product } from '../../@types/product';

type ProductTableProps = {
  products: Product[];
  onProductDelete?: (id: string) => void;
};
export default function ProductTable({ products, onProductDelete }: ProductTableProps) {

  return (
    <table>
      <ProductTableHeader />
      <tbody>
        {products.map(product => <ProductTableRow key={product.id} {...product} onDelete={onProductDelete} />)}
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
      <th></th>
    </tr>
  </thead>
);

type ProductTableRowProps = Product & {
  onDelete?: (id: string) => void;
};
function ProductTableRow({ id, name, desc, price, onSale, categorie, onDelete }: ProductTableRowProps) {

  return (
    <tr>
      <td>{name}</td>
      <td>{desc?.slice(0, 20) ?? 'N/A'}</td>
      <td>{price.toLocaleString('fr-fr', { style: 'currency', currency: 'EUR' })}</td>
      <td>{onSale ? 'Oui' : 'Non'}</td>
      <td>{categorie}</td>
      <td>
        {onDelete && (
          <button onClick={() => onDelete(id)}>Supprimer</button>
        )}
      </td>
    </tr>
  );
}
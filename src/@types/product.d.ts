// Fichier de déclaration TypeScript : « .d.ts » 
// → Description des types de données
// → Aucune logique de code !
// → Ne sera pas compiler en JS

export type Product = {
  id: string;
  name: string;
  desc: string | null;
  price: number;
  onSale: boolean;
  categorie: 'FOOD' | 'NO-FOOD'
};

export type ProductData = Omit<Product, 'id'>;
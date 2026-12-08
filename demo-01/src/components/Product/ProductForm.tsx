import { useActionState, useId } from 'react';
import z from 'zod';
import type { ProductData } from '../../@types/product';

type ProductFormState = {
  formData?: FormData;
  rawData?: {
    [key: string]: string;
  };
  errors?: {
    name?: string[] | undefined;
    desc?: string[] | undefined;
    price?: string[] | undefined;
    onSale?: string[] | undefined;
    categorie?: string[] | undefined;
  };
  now: number;
};
const productSchema: z.ZodType<ProductData> = z.object({
  name: z.string()
    .min(3, 'Le nom doit faire minimum 3 caracteres'),
  desc: z.union([
    z.literal('').transform(_ => null),
    z.string()
      .min(5, 'La description doit faire minimum 5 caracteres')
      .max(1_000, 'La description doit faire maximum 5 caracteres')
  ]).nullable(),
  price: z.coerce.number()
    .positive('Le prix doit être positif'),
  onSale: z.coerce.boolean(),
  categorie: z.enum(['FOOD', 'NO-FOOD'], 'Les categories autorisés sont "FOOD", "NO-FOOD"')
});

type ProductFormProps = {
  onProductSubmit?: (product: ProductData) => void;  // → Exemple avec un NOOP en valeur par defaut
}
export default function ProductForm({ onProductSubmit= () => {} } : ProductFormProps) {

  // ↓ Permet d'obtenir un identifiant pour l'accessibilité
  const inputId = useId();

  // ↓ La résolution de l'action du formulaire
  const handleProduct = (state: ProductFormState, formData: FormData): ProductFormState => {

    //? Extraction des données brutes
    const rawData = Object.fromEntries(formData.entries()) as Record<string, string>;

    //? Validation des données
    const { success, data, error } = productSchema.safeParse(rawData);

    //? Traitement de l'erreur
    if (!success) {
      return {
        formData,
        rawData,
        errors: z.flattenError(error).fieldErrors,
        now: Date.now()
      };
    }

    //? Traitement...
    onProductSubmit(data);

    return {
      formData: undefined,
      rawData: undefined,
      errors: undefined,
      now: Date.now()
    };
  };
  const [state, handleActionSubmit] = useActionState(handleProduct, { now: Date.now() });


  return (
    <form action={handleActionSubmit}>
      <div>
        <label htmlFor={inputId + 'name'}>Nom : </label>
        {/* <input id={inputId + 'name'} type='text' defaultValue={state.formData?.get('name')?.toString()} name='name' /> */}
        <input id={inputId + 'name'} type='text' defaultValue={state.rawData?.name} name='name' />
        {state.errors?.name && (<span className='error'>{state.errors.name}</span>)}
      </div>
      <div>
        <label htmlFor={inputId + 'desc'}>Desc : </label>
        <textarea id={inputId + 'desc'} defaultValue={state.rawData?.desc} name='desc' />
        {state.errors?.desc && (<span className='error'>{state.errors.desc}</span>)}
      </div>
      <div>
        <label htmlFor={inputId + 'price'}>Prix : </label>
        <input id={inputId + 'price'} type='number' defaultValue={state.rawData?.price} name='price' />
        {state.errors?.price && (<span className='error'>{state.errors.price}</span>)}
      </div>
      <div>
        <label htmlFor={inputId + 'onSale'}>En solde : </label>
        <input id={inputId + 'onSale'} type='checkbox' defaultChecked={!!state.rawData?.onSale} name='onSale' />
        {state.errors?.onSale && (<span className='error'>{state.errors.onSale}</span>)}
      </div>
      <div>
        <label htmlFor={inputId + 'cat'}>Categorie : </label>
        <select id={inputId + 'cat'} defaultValue={state.rawData?.categorie ?? ''} name='categorie' key={state.now}>
          <option value='' disabled hidden> --- Veuillez selection une valeur --- </option>
          <option value='FOOD'>Food</option>
          <option value='NO-FOOD'>No food</option>
        </select>
        {state.errors?.categorie && (<span className='error'>{state.errors.categorie}</span>)}
      </div>
      <div>
        <button type='submit'>Valider</button>
      </div>
    </form>
  );
}